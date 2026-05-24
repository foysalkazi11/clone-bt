import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * GET /api/stripe/event-registrations?eventId=xxx
 *
 * Queries Stripe PaymentIntents to build attendee and donor lists.
 * Stripe is the source of truth — no separate DB table needed.
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get("eventId");

    if (!eventId) {
      return NextResponse.json(
        { error: "eventId is required" },
        { status: 400 },
      );
    }

    // Search for succeeded PaymentIntents for this event
    const paymentIntents = await getStripe().paymentIntents.search({
      query: `metadata["spaceEventId"]:"${eventId}" AND status:"succeeded"`,
      limit: 100,
    });

    const attendees: Array<{
      id: string;
      name: string;
      ticketType: string;
      city: string;
      branch: string;
      registeredDate: string;
      status: "paid";
      relationship?: string;
      tshirtSize?: string;
      payer?: string;
      amount?: number;
    }> = [];

    const donors: Array<{
      id: string;
      name: string;
      amount: number;
      message?: string;
      date: string;
    }> = [];

    for (const pi of paymentIntents.data) {
      const meta = pi.metadata;
      const created = new Date(pi.created * 1000);
      const dateStr = created.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      if (meta.type === "ticket") {
        // Parse individual attendee details if available
        // Support both storage formats:
        //   Legacy — single `attendees` key with a JSON array (may exceed 500-char Stripe limit)
        //   Current — indexed `attendee_0`, `attendee_1`, … keys (one object per key)
        const attendeeDetails: Array<{
          firstName: string;
          lastName: string;
          type: string;
          city?: string;
          relationship?: string;
          tshirtSize?: string;
        }> = meta.attendees
          ? JSON.parse(meta.attendees)
          : meta.attendeeCount
            ? Array.from({ length: Number(meta.attendeeCount) }, (_, i) =>
                meta[`attendee_${i}`] ? JSON.parse(meta[`attendee_${i}`]) : null,
              ).filter(Boolean)
            : [];

        const payerName = meta.attendeeName || "";
        const amountDollars = pi.amount / 100;

        if (attendeeDetails.length > 0) {
          // Use full attendee details from registration form
          for (let i = 0; i < attendeeDetails.length; i++) {
            const att = attendeeDetails[i];
            attendees.push({
              id: `${pi.id}-${i}`,
              name: `${att.firstName} ${att.lastName}`,
              ticketType: att.type,
              city: att.city || "",
              branch: att.relationship || "",
              registeredDate: dateStr,
              status: "paid",
              relationship: att.relationship || "",
              tshirtSize: att.tshirtSize || "",
              payer: payerName,
              amount: amountDollars,
            });
          }
        } else {
          // Fallback: use selections count + payer name
          const selections = meta.selections
            ? JSON.parse(meta.selections)
            : [];

          if (selections.length > 0) {
            for (const sel of selections) {
              for (let i = 0; i < sel.quantity; i++) {
                attendees.push({
                  id: `${pi.id}-${sel.tierId}-${i}`,
                  name: i === 0 ? meta.attendeeName : `${meta.attendeeName} +${i}`,
                  ticketType: sel.tierName,
                  city: "",
                  branch: "",
                  registeredDate: dateStr,
                  status: "paid",
                });
              }
            }
          } else {
            attendees.push({
              id: pi.id,
              name: meta.attendeeName,
              ticketType: meta.ticketTierId || "General",
              city: "",
              branch: "",
              registeredDate: dateStr,
              status: "paid",
            });
          }
        }
      } else if (meta.type === "donation") {
        donors.push({
          id: pi.id,
          name: meta.attendeeName,
          amount: pi.amount / 100, // cents → dollars
          message: meta.donorMessage || undefined,
          date: dateStr,
        });
      }
    }

    return NextResponse.json({ attendees, donors });
  } catch (err) {
    console.error("Event registrations error:", err);
    return NextResponse.json(
      { error: "Failed to fetch registrations" },
      { status: 500 },
    );
  }
}
