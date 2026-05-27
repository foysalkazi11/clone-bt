import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const { paymentIntentId } = await req.json();

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: "Missing paymentIntentId" },
        { status: 400 },
      );
    }

    const pi = await getStripe().paymentIntents.retrieve(paymentIntentId);

    if (pi.status === "succeeded") {
      // Generate a simple ticket code
      const ticketCode = `TKT-${pi.id.slice(-8).toUpperCase()}`;

      return NextResponse.json({
        granted: true,
        ticketCode,
        eventId: pi.metadata.spaceEventId,
        type: pi.metadata.type,
      });
    }

    return NextResponse.json({
      granted: false,
      status: pi.status,
    });
  } catch (err) {
    console.error("Stripe confirm-access error:", err);
    return NextResponse.json(
      { error: "Access verification failed" },
      { status: 500 },
    );
  }
}
