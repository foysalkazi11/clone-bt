import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * Query AppSync (public API_KEY auth) to resolve:
 *   spaceEventId → spaceId → tenant.tenantId
 *
 * This is the canonical way to find which tenant owns an event,
 * regardless of what slug appears in the URL.
 */
async function resolveTenantId(spaceEventId: string): Promise<string | null> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  if (!endpoint || !apiKey) {
    console.warn("[Connect] AppSync config missing — cannot resolve tenant from event");
    return null;
  }

  try {
    // Step 1: Get the event's spaceId
    const eventRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        query: `query GetEvent($spaceEventId: ID!) {
          getASpaceEventGlobal(spaceEventId: $spaceEventId) { spaceId }
        }`,
        variables: { spaceEventId },
      }),
    });
    const eventData = await eventRes.json();
    const spaceId = eventData?.data?.getASpaceEventGlobal?.spaceId;

    if (!spaceId) {
      console.warn(`[Connect] Event ${spaceEventId} has no spaceId`);
      return null;
    }

    // Step 2: Get the space's tenant
    const spaceRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        query: `query GetSpace($input: GetASpaceByIdGlobalInput!) {
          getASpaceGlobal(input: $input) { tenant { tenantId } }
        }`,
        variables: { input: { spaceId } },
      }),
    });
    const spaceData = await spaceRes.json();
    const tenantId = spaceData?.data?.getASpaceGlobal?.tenant?.tenantId;

    if (!tenantId) {
      console.warn(`[Connect] Space ${spaceId} has no tenant.tenantId`);
      return null;
    }

    console.log(`[Connect] Resolved: event=${spaceEventId} → space=${spaceId} → tenant=${tenantId}`);
    return tenantId;
  } catch (err) {
    console.error("[Connect] resolveTenantId failed:", err);
    return null;
  }
}

/**
 * Find the Stripe Connect account for a tenant by matching metadata.tenantId.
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
      if (acct.metadata?.tenantId === tenantId && acct.charges_enabled) {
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
  tenantId?: string; // URL slug — may be space slug, not tenant ID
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
      tenantId: urlSlug,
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

    // Resolve connected account:
    // 1. Explicit param from client (authenticated pages)
    // 2. Look up event → space → tenant → Stripe account (public pages)
    // 3. Fall back to URL slug match (legacy)
    let connectedAccountId = stripeConnectedAccountId || null;

    if (!connectedAccountId) {
      // Resolve the actual tenant ID from the event's space hierarchy
      const tenantId = await resolveTenantId(spaceEventId);
      if (tenantId) {
        connectedAccountId = await resolveConnectedAccount(tenantId);
      }
    }

    if (!connectedAccountId && urlSlug) {
      // Legacy fallback: try the URL slug directly (works when slug IS the tenant ID)
      console.log(`[Connect] Trying URL slug "${urlSlug}" as fallback`);
      connectedAccountId = await resolveConnectedAccount(urlSlug);
    }

    // Resolve the tenant ID for metadata — prefer the canonical one
    const resolvedTenantId = connectedAccountId
      ? (await (async (): Promise<string | undefined> => {
          const accounts = await getStripe().accounts.list({ limit: 100 });
          const acct = accounts.data.find((a) => a.id === connectedAccountId);
          return acct?.metadata?.tenantId;
        })()) ?? urlSlug
      : urlSlug;

    // Build metadata for webhook handler
    const metadata: Record<string, string> = {
      spaceEventId,
      type,
      attendeeName,
      attendeeEmail,
    };
    if (resolvedTenantId) metadata.tenantId = resolvedTenantId;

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
