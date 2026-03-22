import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * Resolve the tenant's Stripe Connect account server-side via Stripe API.
 * Lists connected accounts and finds the one with matching tenantId metadata.
 * Works without any auth — purely server-side Stripe API call.
 */
async function resolveConnectedAccount(tenantId: string): Promise<string | null> {
  if (!tenantId) {
    console.warn("[Connect] resolveConnectedAccount called with empty tenantId");
    return null;
  }

  try {
    const accounts = await getStripe().accounts.list({ limit: 100 });
    console.log(`[Connect] Looking for tenantId="${tenantId}" among ${accounts.data.length} accounts`);
    for (const acct of accounts.data) {
      console.log(`[Connect]   ${acct.id}: metadata.tenantId="${acct.metadata?.tenantId}", charges_enabled=${acct.charges_enabled}`);
      if (
        acct.metadata?.tenantId === tenantId &&
        acct.charges_enabled
      ) {
        console.log(`[Connect] Matched → ${acct.id}`);
        return acct.id;
      }
    }
    console.warn(`[Connect] No matching account found for tenantId="${tenantId}"`);
  } catch (err) {
    console.error("[Connect] accounts.list failed:", err);
  }
  return null;
}

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
}

interface CreatePaymentIntentBody {
  spaceEventId: string;
  tenantId?: string; // used to resolve connected account server-side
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
      tenantId,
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

    // Resolve connected account: explicit param > server-side lookup by tenantId
    const connectedAccountId =
      stripeConnectedAccountId ||
      (tenantId ? await resolveConnectedAccount(tenantId) : null);

    // Build metadata for webhook handler
    const metadata: Record<string, string> = {
      spaceEventId,
      type,
      attendeeName,
      attendeeEmail,
    };
    if (tenantId) metadata.tenantId = tenantId;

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

    if (connectedAccountId) {
      // Stripe Connect: money goes to tenant, BigTopa takes platform fee
      const feePercent = parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || "0") / 100;
      console.log(`[Connect] Creating PI with transfer_data.destination=${connectedAccountId}, fee=${feePercent * 100}%`);
      params.transfer_data = { destination: connectedAccountId };
      if (feePercent > 0) {
        params.application_fee_amount = Math.round(amountInCents * feePercent);
      }
    } else {
      console.log("[Connect] No connected account — payment goes to platform only");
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
