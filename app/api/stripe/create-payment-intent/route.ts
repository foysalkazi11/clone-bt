import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * Compute the Stripe `application_fee_amount` (in cents) for a Connect
 * destination charge.
 *
 * ┌─────────────────────────────────────────────────────────────────────┐
 * │ Why this exists:                                                    │
 * │   With destination charges, Stripe deducts its processing fee       │
 * │   (2.9% + 30¢) from the PLATFORM account — not the connected one.   │
 * │   If `application_fee_amount` is missing or only covers the         │
 * │   platform's cut, the platform silently loses the Stripe fee on     │
 * │   every charge and goes negative.                                   │
 * │                                                                     │
 * │ Formula:                                                            │
 * │   application_fee_amount = stripeProcessingFee + platformFee        │
 * │   where:                                                            │
 * │     stripeProcessingFee = round(amount * 0.029) + 30                │
 * │     platformFee         = round(amount * feePercent)                │
 * │                                                                     │
 * │ Connected account receives:                                         │
 * │   amount − application_fee_amount ≈ net after Stripe + platform     │
 * │                                                                     │
 * │ Matches the UI disclosure in the Monetize settings page             │
 * │ (PlatformFeeInfo): "On a $100 ticket you receive ~$97".             │
 * └─────────────────────────────────────────────────────────────────────┘
 *
 * Env: STRIPE_PLATFORM_FEE_PERCENT — e.g. "0", "3", "5". Defaults to "0".
 */
function computeApplicationFee(amountInCents: number): {
  applicationFeeAmount: number;
  stripeProcessingFee: number;
  platformFee: number;
  feePercent: number;
} {
  const feePercent = parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || "0");
  const stripeProcessingFee = Math.round(amountInCents * 0.029) + 30; // 2.9% + 30¢
  const platformFee = Math.round(amountInCents * (feePercent / 100));
  // Cap at the charge amount — Stripe rejects application_fee_amount > amount.
  const applicationFeeAmount = Math.min(
    stripeProcessingFee + platformFee,
    amountInCents,
  );
  return { applicationFeeAmount, stripeProcessingFee, platformFee, feePercent };
}

/**
 * Query AppSync (public API_KEY auth) to resolve:
 *   spaceEventId → spaceId → tenant.tenantId
 *
 * Uses two public (API_KEY) queries:
 *   1. getASpaceEventGlobal — gets the event's spaceId (no auth needed)
 *   2. getEntitiesMetaInfoGlobal — gets tenantInfo from spaceId alone
 *
 * NOTE: We previously used getASpaceGlobal for Step 2, but its input type
 * (GetASpaceByIdGlobalInput) requires BOTH spaceId AND tenantId — creating
 * a circular dependency since tenantId is what we're trying to resolve.
 * getEntitiesMetaInfoGlobal accepts spaceId as optional-only input and
 * returns tenantInfo.tenantId, breaking the cycle.
 */
async function resolveTenantId(spaceEventId: string): Promise<string | null> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  if (!endpoint || !apiKey) {
    console.warn("[Connect] AppSync config missing — cannot resolve tenant from event");
    return null;
  }

  const headers = { "Content-Type": "application/json", "x-api-key": apiKey };

  try {
    // Step 1: Get the event's spaceId
    const eventRes = await fetch(endpoint, {
      method: "POST",
      headers,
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

    // Step 2: Resolve space → tenant via getEntitiesMetaInfoGlobal
    // This query accepts spaceId alone (tenantId is optional) and returns
    // the tenant metadata including tenantId.
    const metaRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query GetEntityMeta($input: GetEntitiesMetaInfoGlobalInput!) {
          getEntitiesMetaInfoGlobal(input: $input) {
            tenantInfo { tenantId }
          }
        }`,
        variables: { input: { spaceId } },
      }),
    });
    const metaData = await metaRes.json();
    const tenantId = metaData?.data?.getEntitiesMetaInfoGlobal?.tenantInfo?.tenantId;

    if (!tenantId) {
      console.warn(
        `[Connect] Space ${spaceId} → no tenantId via getEntitiesMetaInfoGlobal`,
        metaData?.errors ? JSON.stringify(metaData.errors) : "(no GQL errors)",
      );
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
 *
 * Paginates through all connected accounts (Stripe returns max 100 per page).
 * TODO: Replace with a direct DB lookup (Tenant.stripeAccountId) once the
 * authenticated tenant query is accessible from this server route, or add
 * stripeAccountId to the TenantGlobal type in the GraphQL schema.
 */
async function resolveConnectedAccount(tenantId: string): Promise<string | null> {
  if (!tenantId) {
    console.warn("[Connect] resolveConnectedAccount called with empty tenantId");
    return null;
  }

  try {
    const stripe = getStripe();
    let hasMore = true;
    let startingAfter: string | undefined;
    let pageCount = 0;

    while (hasMore) {
      const params: Stripe.AccountListParams = { limit: 100 };
      if (startingAfter) params.starting_after = startingAfter;

      const accounts = await stripe.accounts.list(params);
      pageCount++;

      if (pageCount === 1) {
        console.log(`[Connect] Looking for tenantId="${tenantId}" (page 1, ${accounts.data.length} accounts)`);
      }

      for (const acct of accounts.data) {
        if (acct.metadata?.tenantId === tenantId && acct.charges_enabled) {
          console.log(`[Connect] Matched → ${acct.id} (found on page ${pageCount})`);
          return acct.id;
        }
      }

      hasMore = accounts.has_more;
      if (hasMore && accounts.data.length > 0) {
        startingAfter = accounts.data[accounts.data.length - 1].id;
      }
    }

    console.warn(`[Connect] No matching account found for tenantId="${tenantId}" (searched ${pageCount} page(s))`);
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

// Product item sent by useShopCheckout — unitPrice is a hint only, validated server-side
interface OrderItemBody {
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;   // base price in cents — backend applies campaign discount server-side
  campaignId?: string; // optional — backend uses to compute and validate effective price
}

interface ShippingAddressBody {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface CreatePaymentIntentBody {
  // ── Existing single-item path (tickets + donations) ──────────
  spaceEventId?: string;
  resolvedTenantId?: string; // Server-resolved tenant ID (from event page SSR)
  tenantId?: string; // URL slug — may be space slug, not tenant ID
  type?: "ticket" | "donation" | "product";
  amount?: number; // dollars — converted to cents here (single-item path)
  currency?: string;
  attendeeName?: string;
  attendeeEmail?: string;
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

  // ── New multi-item path (shop products) ─────────────────────
  // When `items` is present, use the shop checkout path.
  // Backward compat: existing ticket/donation callers never send `items`.
  items?: OrderItemBody[];
  shippingAddress?: ShippingAddressBody;
  shippingCost?: number; // cents — flat rate shipping added to order total
  campaignRef?: string; // deployment attribution — stored in PI metadata
}

// ── AppSync helper (shop checkout path) ───────────────────────────────────

async function callAppSyncShop(
  query: string,
  variables: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  if (!endpoint || !apiKey) throw new Error("[Shop] AppSync config missing");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": apiKey },
    body: JSON.stringify({ query, variables }),
  });

  const data = await res.json();
  if (data.errors?.length) throw new Error(data.errors[0].message);
  return data.data ?? {};
}

/**
 * Shop checkout path — handles items[] from useShopCheckout.
 *
 * Flow:
 *   1. Create Stripe PaymentIntent with client-provided amount (hint)
 *   2. Call createOrder mutation — server validates prices against MongoDB,
 *      creates Order with status='pending', returns orderId
 *   3. Update PI metadata with orderId so webhook can call updateOrderStatus
 *   4. Return { clientSecret, paymentIntentId, orderId }
 */
async function handleShopCheckout(body: CreatePaymentIntentBody): Promise<NextResponse> {
  const {
    tenantId: urlSlug,
    items = [],
    attendeeName = "",
    attendeeEmail = "",
    shippingAddress,
    shippingCost = 0,
    stripeConnectedAccountId,
    campaignRef,
    currency = "usd",
  } = body;

  if (!items.length || !attendeeName || !attendeeEmail) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Client-provided total used only to initialize the PaymentIntent.
  // createOrder resolver validates all prices server-side against MongoDB.
  const itemTotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const amountInCents = itemTotal + Math.max(0, Math.round(shippingCost));

  if (amountInCents <= 0) {
    return NextResponse.json({ error: "Order total must be greater than zero" }, { status: 400 });
  }

  // Resolve Connect account — same priority chain as single-item path
  let connectedAccountId = stripeConnectedAccountId || null;
  if (!connectedAccountId && urlSlug) {
    connectedAccountId = await resolveConnectedAccount(urlSlug);
  }

  const metadata: Record<string, string> = {
    type: "product",
    attendeeName,
    attendeeEmail,
    itemCount: String(items.length),
  };
  if (urlSlug) metadata.tenantId = urlSlug;
  if (campaignRef) metadata.deploymentRef = campaignRef;
  if (shippingAddress) metadata.shippingAddress = JSON.stringify(shippingAddress);
  if (shippingCost > 0) metadata.shippingCost = String(shippingCost);

  const params: Stripe.PaymentIntentCreateParams = {
    amount: amountInCents,
    currency,
    metadata,
    receipt_email: attendeeEmail,
    automatic_payment_methods: { enabled: true },
  };

  if (connectedAccountId) {
    // Destination charge: money routes to tenant; BigTopa must recoup the
    // Stripe processing fee (2.9% + 30¢) via application_fee_amount, or the
    // platform account goes negative. Platform fee (if any) is added on top.
    const { applicationFeeAmount, stripeProcessingFee, platformFee, feePercent } =
      computeApplicationFee(amountInCents);
    params.transfer_data = { destination: connectedAccountId };
    params.application_fee_amount = applicationFeeAmount;
    console.log(
      `[Shop][Connect] amount=${amountInCents}¢ stripeFee=${stripeProcessingFee}¢ ` +
        `platformFee=${platformFee}¢ (${feePercent}%) applicationFee=${applicationFeeAmount}¢`,
    );
  }

  // Step 1: Create Stripe PaymentIntent
  const paymentIntent = await getStripe().paymentIntents.create(params);

  // Step 2: Create Order in MongoDB via createOrder mutation.
  // Resolver validates prices server-side and returns the real orderId.
  let orderId: string = paymentIntent.id; // fallback — overwritten on success
  try {
    const orderData = await callAppSyncShop(
      `mutation CreateOrder($input: CreateOrderInput!) {
        createOrder(input: $input) {
          clientSecret
          paymentIntentId
          orderId
        }
      }`,
      {
        input: {
          tenantId: urlSlug || "",
          paymentIntentId: paymentIntent.id,
          items: items.map((i) => ({
            type: "product",
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            ...(i.campaignId ? { campaignId: i.campaignId } : {}),
          })),
          attendeeInfo: { name: attendeeName, email: attendeeEmail },
          ...(shippingAddress ? { shippingAddress } : {}),
        },
      },
    );

    const returned = (orderData.createOrder as { orderId?: string } | null)?.orderId;
    if (returned) orderId = returned;

    // Step 3: Stamp orderId into PI metadata so webhook can call updateOrderStatus
    await getStripe().paymentIntents.update(paymentIntent.id, {
      metadata: { ...metadata, orderId },
    });
  } catch (err) {
    // createOrder failed — cancel the PI to avoid a dangling charge with no order record
    console.error("[Shop] createOrder failed — cancelling PaymentIntent:", err);
    await getStripe().paymentIntents.cancel(paymentIntent.id).catch(() => {});
    const message = err instanceof Error ? err.message : "Order creation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
    orderId,
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: CreatePaymentIntentBody = await req.json();

    // ── Shop checkout path — items[] present ──────────────────
    if (body.items && body.items.length > 0) {
      return await handleShopCheckout(body);
    }

    // ── Existing ticket / donation path ───────────────────────
    const {
      spaceEventId,
      resolvedTenantId,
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

    // ── Resolve connected account ──────────────────────────────────
    // Priority:
    //   1. Explicit param from client (authenticated pages with tenant context)
    //   2. resolvedTenantId from event page SSR (server-resolved, most reliable)
    //   3. AppSync chain: event → space → tenant (fallback)
    //   4. URL slug as tenantId directly (legacy fallback)
    let connectedAccountId = stripeConnectedAccountId || null;
    let canonicalTenantId: string | null = null;
    let resolutionPath = "none";

    if (connectedAccountId) {
      resolutionPath = "explicit";
      canonicalTenantId = resolvedTenantId || urlSlug || null;
    }

    // Path 2: Use resolvedTenantId from event page SSR
    if (!connectedAccountId && resolvedTenantId) {
      connectedAccountId = await resolveConnectedAccount(resolvedTenantId);
      if (connectedAccountId) {
        canonicalTenantId = resolvedTenantId;
        resolutionPath = "resolvedTenantId";
      }
    }

    // Path 3: AppSync chain fallback (event → space → tenant)
    if (!connectedAccountId) {
      const chainTenantId = await resolveTenantId(spaceEventId);
      if (chainTenantId) {
        connectedAccountId = await resolveConnectedAccount(chainTenantId);
        if (connectedAccountId) {
          canonicalTenantId = chainTenantId;
          resolutionPath = "appSyncChain";
        }
      }
    }

    // Path 4: URL slug as tenantId directly (works when slug IS the tenant ID)
    if (!connectedAccountId && urlSlug) {
      connectedAccountId = await resolveConnectedAccount(urlSlug);
      if (connectedAccountId) {
        canonicalTenantId = urlSlug;
        resolutionPath = "urlSlugFallback";
      }
    }

    const effectiveTenantId = canonicalTenantId || resolvedTenantId || urlSlug;

    // Build metadata for webhook handler
    const metadata: Record<string, string> = {};
    if (effectiveTenantId) metadata.tenantId = effectiveTenantId;
    if (spaceEventId) metadata.spaceEventId = spaceEventId;
    if (type) metadata.type = type;
    if (attendeeName) metadata.attendeeName = attendeeName;
    if (attendeeEmail) metadata.attendeeEmail = attendeeEmail;

    if (ticketTierId) metadata.ticketTierId = ticketTierId;
    if (donorMessage) metadata.donorMessage = donorMessage;
    if (selections) metadata.selections = JSON.stringify(selections);
    // Store each attendee as its own metadata key (attendee_0, attendee_1, …).
    // Stripe caps each metadata value at 500 chars; a single serialised array
    // easily exceeds this with 4+ attendees. Per-attendee keys stay ~100–150 chars.
    if (attendees && attendees.length > 0) {
      metadata.attendeeCount = String(attendees.length);
      attendees.forEach((a, i) => {
        metadata[`attendee_${i}`] = JSON.stringify(a);
      });
    }

    // Build PaymentIntent params — Connect mode if tenant has a connected account
    const params: Stripe.PaymentIntentCreateParams = {
      amount: amountInCents,
      currency,
      metadata,
      receipt_email: attendeeEmail,
      automatic_payment_methods: { enabled: true },
    };

    if (connectedAccountId) {
      // Stripe Connect destination charge:
      //   - transfer_data.destination sends the charge to the tenant
      //   - application_fee_amount MUST cover Stripe's processing fee
      //     (2.9% + 30¢), otherwise the platform account eats it and
      //     drifts negative over time
      //   - any platform fee (STRIPE_PLATFORM_FEE_PERCENT) is layered on top
      const { applicationFeeAmount, stripeProcessingFee, platformFee, feePercent } =
        computeApplicationFee(amountInCents);
      console.log(
        `[Connect] Resolution: path=${resolutionPath}, tenant=${effectiveTenantId}, account=${connectedAccountId}`,
      );
      console.log(
        `[Connect] amount=${amountInCents}¢ stripeFee=${stripeProcessingFee}¢ ` +
          `platformFee=${platformFee}¢ (${feePercent}%) applicationFee=${applicationFeeAmount}¢`,
      );
      params.transfer_data = { destination: connectedAccountId };
      params.application_fee_amount = applicationFeeAmount;
    } else {
      console.warn(`[Connect] Resolution: path=${resolutionPath}, tenant=${effectiveTenantId}, account=NONE — payment goes to platform only`);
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
