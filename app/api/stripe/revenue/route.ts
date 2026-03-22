import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * GET /api/stripe/revenue?accountId=acct_xxx&tenantId=xxx&eventIds=id1,id2,id3
 *
 * Returns revenue summary scoped to a single tenant.
 *
 * Scoping strategy:
 * 1. eventIds — search PaymentIntents by spaceEventId metadata (most reliable)
 * 2. transfers to connected account (catches Connect-routed payments)
 * 3. metadata.tenantId match (for future payments that store tenantId)
 *
 * Results are de-duplicated by PaymentIntent ID.
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const accountId = searchParams.get("accountId");
    const tenantId = searchParams.get("tenantId");
    const eventIdsParam = searchParams.get("eventIds");

    if (!accountId && !eventIdsParam) {
      return NextResponse.json(
        { error: "Missing accountId or eventIds" },
        { status: 400 },
      );
    }

    const succeeded = new Map<string, Stripe.PaymentIntent>();

    // Prong 1: Search by event IDs (most reliable — works for all payments)
    if (eventIdsParam) {
      const eventIds = eventIdsParam.split(",").map((id) => id.trim()).filter(Boolean);
      for (const eventId of eventIds) {
        try {
          const result = await getStripe().paymentIntents.search({
            query: `metadata["spaceEventId"]:"${eventId}" AND status:"succeeded"`,
            limit: 100,
          });
          for (const pi of result.data) {
            succeeded.set(pi.id, pi);
          }
        } catch {
          // Search may fail for some IDs — continue with others
        }
      }
    }

    // Prong 2: List transfers to connected account (catches Connect payments)
    if (accountId) {
      try {
        const transfers = await getStripe().transfers.list({
          destination: accountId,
          limit: 100,
        });

        const chargeIds: string[] = [];
        for (const transfer of transfers.data) {
          if (transfer.source_transaction) {
            chargeIds.push(transfer.source_transaction as string);
          }
        }

        const batchSize = 10;
        for (let i = 0; i < chargeIds.length; i += batchSize) {
          const batch = chargeIds.slice(i, i + batchSize);
          const results = await Promise.all(
            batch.map((chargeId) =>
              getStripe()
                .charges.retrieve(chargeId, { expand: ["payment_intent"] })
                .catch(() => null),
            ),
          );
          for (const charge of results) {
            if (!charge) continue;
            const pi = charge.payment_intent as Stripe.PaymentIntent | null;
            if (pi && pi.status === "succeeded") {
              succeeded.set(pi.id, pi);
            }
          }
        }
      } catch {
        // Transfers may fail if account is not fully active yet
      }
    }

    // Prong 3: Check for tenantId metadata match (future payments)
    if (tenantId && succeeded.size === 0) {
      try {
        const list = await getStripe().paymentIntents.list({ limit: 100 });
        for (const pi of list.data) {
          if (
            pi.status === "succeeded" &&
            pi.metadata.spaceEventId &&
            pi.metadata.tenantId === tenantId
          ) {
            succeeded.set(pi.id, pi);
          }
        }
      } catch {
        // Non-critical fallback
      }
    }

    const allPIs = Array.from(succeeded.values());
    const totalRevenue = allPIs.reduce((sum, pi) => sum + pi.amount, 0);

    // Group by type
    let ticketRevenue = 0;
    let donationRevenue = 0;
    let shopRevenue = 0;
    let ticketCount = 0;
    let donationCount = 0;
    let shopCount = 0;

    for (const pi of allPIs) {
      const amount = pi.amount / 100;
      const piType = pi.metadata.type || "ticket";
      if (piType === "donation") { donationRevenue += amount; donationCount++; }
      else if (piType === "shop") { shopRevenue += amount; shopCount++; }
      else { ticketRevenue += amount; ticketCount++; }
    }

    // Sort by most recent first, then take top 50 for display
    allPIs.sort((a, b) => b.created - a.created);

    const recentTransactions = allPIs.slice(0, 50).map((pi) => ({
      id: pi.id,
      amount: pi.amount / 100,
      currency: pi.currency,
      created: new Date(pi.created * 1000).toISOString(),
      description: pi.description || pi.metadata.type || "ticket",
      attendeeName: pi.metadata.attendeeName,
      attendeeEmail: pi.metadata.attendeeEmail,
      spaceEventId: pi.metadata.spaceEventId,
      type: (pi.metadata.type || "ticket") as "ticket" | "donation" | "shop",
    }));

    return NextResponse.json({
      totalRevenue: totalRevenue / 100,
      ticketRevenue,
      donationRevenue,
      shopRevenue,
      transactionCount: allPIs.length,
      ticketCount,
      donationCount,
      shopCount,
      recentTransactions,
      currency: "usd",
    });
  } catch (err) {
    console.error("Stripe revenue error:", err);

    if (
      err instanceof Stripe.errors.StripeError &&
      (err.code === "account_invalid" || err.type === "StripePermissionError")
    ) {
      return NextResponse.json({
        totalRevenue: 0,
        ticketRevenue: 0,
        donationRevenue: 0,
        shopRevenue: 0,
        transactionCount: 0,
        ticketCount: 0,
        donationCount: 0,
        shopCount: 0,
        recentTransactions: [],
        currency: "usd",
      });
    }

    const message =
      err instanceof Error ? err.message : "Revenue fetch failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
