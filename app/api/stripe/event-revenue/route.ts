import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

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

    // Accept comma-separated IDs to search multiple variants
    // e.g. "meeks-reunion,meeks-reunion-2026"
    const ids = spaceEventId.split(",").map((id) => id.trim()).filter(Boolean);

    // Search for each ID and merge results (deduplicate by PI id)
    const allPayments = new Map<string, Stripe.PaymentIntent>();
    for (const id of ids) {
      const result = await getStripe().paymentIntents.search({
        query: `metadata["spaceEventId"]:"${id}" AND status:"succeeded"`,
        limit: 100,
      });
      for (const pi of result.data) {
        allPayments.set(pi.id, pi);
      }
    }

    const result = { data: Array.from(allPayments.values()) };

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
