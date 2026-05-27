import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

// ── AppSync mutation caller (API_KEY auth) ─────────────────────────────────

async function callAppSync(
  query: string,
  variables: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  if (!endpoint || !apiKey) {
    throw new Error("[Webhook] AppSync config missing");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": apiKey },
    body: JSON.stringify({ query, variables }),
  });

  const data = await res.json();
  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }
  return data.data ?? {};
}

// ── Ticket / donation path ─────────────────────────────────────────────────

async function handleTicketPaymentSucceeded(pi: Stripe.PaymentIntent): Promise<void> {
  const { spaceEventId, type, attendeeName, attendeeEmail, ticketTierId, donorMessage, selections } =
    pi.metadata;

  if (type === "ticket") {
    await callAppSync(
      `mutation RegisterForEvent($input: RegisterForEventGlobalInput!) {
        registerForEventGlobal(input: $input) { granted ticketCode }
      }`,
      {
        input: {
          paymentIntentId: pi.id,
          spaceEventId,
          attendeeName,
          attendeeEmail,
          ticketTierId,
          selections: selections ? JSON.parse(selections) : undefined,
        },
      },
    ).catch((err) =>
      console.error("[Webhook] registerForEventGlobal failed:", err),
    );
  }

  if (type === "donation") {
    await callAppSync(
      `mutation DonateToEvent($input: DonateToEventGlobalInput!) {
        donateToEventGlobal(input: $input) { success }
      }`,
      {
        input: {
          paymentIntentId: pi.id,
          spaceEventId,
          attendeeName,
          attendeeEmail,
          donorMessage,
        },
      },
    ).catch((err) =>
      console.error("[Webhook] donateToEventGlobal failed:", err),
    );
  }
}

// ── Shop / product path ────────────────────────────────────────────────────

async function handleProductPaymentSucceeded(pi: Stripe.PaymentIntent): Promise<void> {
  const { orderId, deploymentRef } = pi.metadata;

  if (!orderId) {
    console.error("[Webhook] product payment succeeded but no orderId in metadata:", pi.id);
    return;
  }

  // 1. Confirm order — order was pre-created as 'pending' in the REST route
  await callAppSync(
    `mutation UpdateOrderStatus($orderId: String!, $status: String!) {
      updateOrderStatus(orderId: $orderId, status: $status) {
        _id status confirmedAt fulfillmentStatus
      }
    }`,
    { orderId, status: "confirmed" },
  ).catch((err) => console.error("[Webhook] updateOrderStatus failed:", err));

  // 2. Attribution — record order against campaign deployment
  if (deploymentRef) {
    // BACKEND NEEDED: increment CampaignDeployment.orderCount for deploymentRef
    console.log(`[Webhook] Campaign attribution: deployment=${deploymentRef}, order=${orderId}`);
  }

  // 3. Inventory — decrement variant.inventory, set isAvailable=false if 0
  // TODO (backend): wire inventory update resolver once stream notification mutation confirmed
  console.log(`[Webhook] TODO inventory decrement for order=${orderId}`);

  // 4. Fulfillment routing
  // Self-fulfilled: stream notification "New order: [buyer] — [items]" — pending stream mutation type confirmation from backend
  // Printify: triggerPrintifyOrder — Track 3
  console.log(`[Webhook] TODO fulfillment routing for order=${orderId}`);
}

async function handleProductPaymentFailed(pi: Stripe.PaymentIntent): Promise<void> {
  const { orderId } = pi.metadata;

  if (!orderId) {
    console.warn("[Webhook] product payment failed but no orderId in metadata:", pi.id);
    return;
  }

  await callAppSync(
    `mutation UpdateOrderStatus($orderId: String!, $status: String!) {
      updateOrderStatus(orderId: $orderId, status: $status) { _id status }
    }`,
    { orderId, status: "failed" },
  ).catch((err) => console.error("[Webhook] updateOrderStatus(failed) failed:", err));
}

// ── Main handler ───────────────────────────────────────────────────────────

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
        `type=${pi.metadata.type ?? "unknown"}`,
        `tenant=${pi.metadata.tenantId ?? "unknown"}`,
      );

      try {
        if (pi.metadata.type === "product") {
          await handleProductPaymentSucceeded(pi);
        } else {
          // ticket | donation — existing path
          await handleTicketPaymentSucceeded(pi);
        }
      } catch (err) {
        console.error("[Webhook] payment_intent.succeeded handler failed:", err);
        // Return 200 to prevent Stripe retry storms — log for manual recovery
      }
      break;
    }

    case "payment_intent.payment_failed": {
      const pi = event.data.object as Stripe.PaymentIntent;
      console.log(
        `[Stripe Webhook] Payment failed: ${pi.id}`,
        `type=${pi.metadata.type ?? "unknown"}`,
        `reason=${pi.last_payment_error?.message}`,
      );

      if (pi.metadata.type === "product") {
        await handleProductPaymentFailed(pi).catch((err) =>
          console.error("[Webhook] payment_intent.payment_failed handler failed:", err),
        );
      } else {
        // BACKEND NEEDED: update ticket/donation registration status to 'failed' if pre-created
        console.log(`[Webhook] Ticket/donation payment failed: ${pi.id}`);
      }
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
