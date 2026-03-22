import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
}

interface CreatePaymentIntentBody {
  spaceEventId: string;
  type: "ticket" | "donation";
  amount: number; // dollars — converted to cents here
  currency?: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketTierId?: string;
  donorMessage?: string;
  stripeConnectedAccountId?: string; // tenant's Connect account — enables split payments
  selections?: Array<{
    tierId: string;
    tierName: string;
    quantity: number;
    price: number;
  }>;
  attendees?: AttendeeDetail[];
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: CreatePaymentIntentBody = await req.json();
    const {
      spaceEventId,
      type,
      amount,
      currency = "usd",
      attendeeName,
      attendeeEmail,
      ticketTierId,
      donorMessage,
      stripeConnectedAccountId,
      selections,
      attendees,
    } = body;

    if (!spaceEventId || !amount || amount <= 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const amountInCents = Math.round(amount * 100);

    // Build metadata for webhook handler
    const metadata: Record<string, string> = {
      spaceEventId,
      type,
      attendeeName,
      attendeeEmail,
    };

    if (ticketTierId) metadata.ticketTierId = ticketTierId;
    if (donorMessage) metadata.donorMessage = donorMessage;
    if (selections) metadata.selections = JSON.stringify(selections);
    if (attendees) metadata.attendees = JSON.stringify(attendees);

    // Build PaymentIntent params — Connect mode if tenant has a connected account
    const params: Stripe.PaymentIntentCreateParams = {
      amount: amountInCents,
      currency,
      metadata,
      receipt_email: attendeeEmail,
      automatic_payment_methods: { enabled: true },
    };

    if (stripeConnectedAccountId) {
      // Stripe Connect: money goes to tenant, BigTopa takes platform fee
      // STRIPE_PLATFORM_FEE_PERCENT env var (0-100) — will be driven by plan tiers later
      const feePercent = parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || "3") / 100;
      params.transfer_data = { destination: stripeConnectedAccountId };
      if (feePercent > 0) {
        params.application_fee_amount = Math.round(amountInCents * feePercent);
      }
    }

    const paymentIntent = await getStripe().paymentIntents.create(params);

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (err) {
    console.error("Stripe create-payment-intent error:", err);
    const message =
      err instanceof Stripe.errors.StripeError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Payment initialization failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
