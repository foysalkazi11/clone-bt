import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

export async function POST(req: Request): Promise<Response> {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "payment_intent.succeeded": {
      const pi = event.data.object as Stripe.PaymentIntent;
      console.log(
        `[Stripe Webhook] Payment succeeded: ${pi.id}`,
        `type=${pi.metadata.type}`,
        `event=${pi.metadata.spaceEventId}`,
        `attendee=${pi.metadata.attendeeName} <${pi.metadata.attendeeEmail}>`,
      );
      // TODO: Create EventRegistration record in DB
      // TODO: Grant event access (add participant for virtual events)
      // TODO: Send confirmation email with ticket code
      break;
    }

    case "payment_intent.payment_failed": {
      const pi = event.data.object as Stripe.PaymentIntent;
      console.log(
        `[Stripe Webhook] Payment failed: ${pi.id}`,
        `reason=${pi.last_payment_error?.message}`,
      );
      // TODO: Update registration status to 'failed'
      break;
    }

    case "account.updated": {
      const account = event.data.object as Stripe.Account;
      console.log(
        `[Stripe Webhook] Connect account updated: ${account.id}`,
        `charges_enabled=${account.charges_enabled}`,
      );
      // TODO: Update tenant Connect status in DB
      break;
    }

    // Stream A stubs — implement post-MVP
    case "checkout.session.completed":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
    case "invoice.payment_failed":
      console.log(`[Stripe Webhook] Stream A event (stub): ${event.type}`);
      break;
  }

  return new Response("ok", { status: 200 });
}
