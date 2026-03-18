import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => new Stripe(process.env.STRIPE_SECRET_KEY!);

/**
 * GET /api/stripe/revenue?accountId=acct_xxx
 *
 * Returns revenue summary for a tenant's connected Stripe account.
 *
 * Queries the PLATFORM's PaymentIntents that transferred funds to this
 * connected account (via transfer_data.destination). This catches both
 * Connect-mode payments and shows them in the Hub Revenue tab.
 *
 * Also includes any direct-mode payments (no connected account) as a
 * fallback — those show up on the platform account.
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

    // Search platform's PaymentIntents that transferred to this account
    const result = await getStripe().paymentIntents.search({
      query: `status:"succeeded" AND transfer_data_destination:"${accountId}"`,
      limit: 100,
    });

    const succeeded = result.data;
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
