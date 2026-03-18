import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => new Stripe(process.env.STRIPE_SECRET_KEY!);

interface TransactionItem {
  id: string;
  amount: number;
  currency: string;
  created: string;
  type: "ticket" | "donation";
  attendeeName: string;
  attendeeEmail: string;
  ticketTierName?: string;
  donorMessage?: string;
}

/**
 * GET /api/stripe/event-revenue?spaceEventId=xxx
 *
 * Returns revenue breakdown for a specific event:
 * - Total revenue, ticket revenue, donation revenue
 * - Transaction count by type
 * - Recent transactions list
 *
 * Uses Stripe PaymentIntents search filtered by metadata.spaceEventId.
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const spaceEventId = searchParams.get("spaceEventId");

    if (!spaceEventId) {
      return NextResponse.json(
        { error: "Missing spaceEventId" },
        { status: 400 },
      );
    }

    // Search for PaymentIntents with this event ID in metadata
    const result = await getStripe().paymentIntents.search({
      query: `metadata["spaceEventId"]:"${spaceEventId}" AND status:"succeeded"`,
      limit: 100,
    });

    let ticketRevenue = 0;
    let donationRevenue = 0;
    let ticketCount = 0;
    let donationCount = 0;
    const transactions: TransactionItem[] = [];

    for (const pi of result.data) {
      const amountDollars = pi.amount / 100;
      const piType = (pi.metadata.type as "ticket" | "donation") || "ticket";

      if (piType === "donation") {
        donationRevenue += amountDollars;
        donationCount++;
      } else {
        ticketRevenue += amountDollars;
        ticketCount++;
      }

      transactions.push({
        id: pi.id,
        amount: amountDollars,
        currency: pi.currency,
        created: new Date(pi.created * 1000).toISOString(),
        type: piType,
        attendeeName: pi.metadata.attendeeName || "Anonymous",
        attendeeEmail: pi.metadata.attendeeEmail || "",
        ticketTierName: pi.metadata.ticketTierName,
        donorMessage: pi.metadata.donorMessage,
      });
    }

    // Sort by most recent first
    transactions.sort(
      (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime(),
    );

    return NextResponse.json({
      totalRevenue: ticketRevenue + donationRevenue,
      ticketRevenue,
      donationRevenue,
      ticketCount,
      donationCount,
      transactionCount: ticketCount + donationCount,
      transactions: transactions.slice(0, 50),
      currency: "usd",
    });
  } catch (err) {
    console.error("Stripe event-revenue error:", err);
    const message =
      err instanceof Error ? err.message : "Revenue fetch failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
