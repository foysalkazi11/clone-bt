import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * GET /api/stripe/debug-resolve?tenantId=xxx
 *
 * Diagnostic endpoint — runs the same resolution logic as create-payment-intent
 * and shows exactly what it finds. Also checks the latest PaymentIntent to see
 * if transfer_data was set.
 */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get("tenantId");

  if (!tenantId) {
    return NextResponse.json({ error: "Missing tenantId" }, { status: 400 });
  }

  try {
    // Step 1: Run the same resolution logic
    const accounts = await getStripe().accounts.list({ limit: 100 });
    const allAccounts = accounts.data.map((a) => ({
      id: a.id,
      metadataTenantId: a.metadata?.tenantId ?? null,
      metadataSpaceSlugs: a.metadata?.spaceSlugs ?? null,
      chargesEnabled: a.charges_enabled,
      detailsSubmitted: a.details_submitted,
    }));

    const matched = accounts.data.find((a) => {
      if (!a.charges_enabled) return false;
      if (a.metadata?.tenantId === tenantId) return true;
      const spaceSlugs = (a.metadata?.spaceSlugs || "").split(",").map((s: string) => s.trim()).filter(Boolean);
      return spaceSlugs.includes(tenantId);
    });

    // Step 2: Check the latest PaymentIntents for transfer_data
    const recentPIs = await getStripe().paymentIntents.list({ limit: 5 });
    const piInfo = recentPIs.data.map((pi) => ({
      id: pi.id,
      amount: pi.amount,
      status: pi.status,
      created: new Date(pi.created * 1000).toISOString(),
      metadataTenantId: pi.metadata?.tenantId ?? null,
      metadataType: pi.metadata?.type ?? null,
      transferData: pi.transfer_data ?? null,
      applicationFeeAmount: pi.application_fee_amount ?? null,
    }));

    return NextResponse.json({
      tenantId,
      totalAccounts: accounts.data.length,
      allAccounts,
      resolvedAccount: matched
        ? { id: matched.id, chargesEnabled: matched.charges_enabled }
        : null,
      recentPaymentIntents: piInfo,
    });
  } catch (err) {
    console.error("Debug resolve error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Debug failed" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/stripe/debug-resolve
 * Body: { accountId: string, spaceSlugs: string }
 *
 * Updates a Stripe Connect account's metadata to include space slugs.
 * spaceSlugs is a comma-separated list of space slugs that should resolve
 * to this connected account (e.g. "meeks-reunion,another-space").
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const { accountId, spaceSlugs } = await req.json();

    if (!accountId || !spaceSlugs) {
      return NextResponse.json(
        { error: "Missing accountId or spaceSlugs" },
        { status: 400 },
      );
    }

    const account = await getStripe().accounts.update(accountId, {
      metadata: { spaceSlugs },
    });

    return NextResponse.json({
      accountId: account.id,
      metadata: account.metadata,
    });
  } catch (err) {
    console.error("Update account metadata error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 },
    );
  }
}
