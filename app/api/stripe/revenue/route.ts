import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * GET /api/stripe/revenue?accountId=acct_xxx
 *
 * Returns revenue summary for a tenant's connected Stripe account.
 *
 * Uses transfers.list to find all payments routed to the connected account,
 * then fetches the associated charges (with expanded payment_intent) to get
 * metadata like type, attendee info, etc.
 *
 * Compatible with all Stripe API versions (replaces the deprecated
 * paymentIntents.search with transfer_data_destination filter).
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const accountId = searchParams.get("accountId");

    if (!accountId) {
      return NextResponse.json(
        { error: "Missing accountId" },
        { status: 400 },
      );
    }

    // List transfers to this connected account
    const transfers = await getStripe().transfers.list({
      destination: accountId,
      limit: 100,
    });

    // Collect unique charge IDs from the transfers
    const chargeIds: string[] = [];
    for (const transfer of transfers.data) {
      if (transfer.source_transaction) {
        chargeIds.push(transfer.source_transaction as string);
      }
    }

    // Batch fetch charges with expanded payment_intent (10 at a time)
    const succeeded: Stripe.PaymentIntent[] = [];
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
          succeeded.push(pi);
        }
      }
    }

    const totalRevenue = succeeded.reduce((sum, pi) => sum + pi.amount, 0);

    // Group by type
    let ticketRevenue = 0;
    let donationRevenue = 0;
    let shopRevenue = 0;
    let ticketCount = 0;
    let donationCount = 0;
    let shopCount = 0;

    const recentTransactions = succeeded.slice(0, 30).map((pi) => {
      const amount = pi.amount / 100;
      const piType = pi.metadata.type || "ticket";

      if (piType === "donation") {
        donationRevenue += amount;
        donationCount++;
      } else if (piType === "shop") {
        shopRevenue += amount;
        shopCount++;
      } else {
        ticketRevenue += amount;
        ticketCount++;
      }

      return {
        id: pi.id,
        amount,
        currency: pi.currency,
        created: new Date(pi.created * 1000).toISOString(),
        description: pi.description || piType,
        attendeeName: pi.metadata.attendeeName,
        attendeeEmail: pi.metadata.attendeeEmail,
        spaceEventId: pi.metadata.spaceEventId,
        type: piType as "ticket" | "donation" | "shop",
      };
    });

    return NextResponse.json({
      totalRevenue: totalRevenue / 100,
      ticketRevenue,
      donationRevenue,
      shopRevenue,
      transactionCount: succeeded.length,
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
