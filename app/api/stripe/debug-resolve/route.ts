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
      chargesEnabled: a.charges_enabled,
      detailsSubmitted: a.details_submitted,
    }));

    const matched = accounts.data.find(
      (a) => a.metadata?.tenantId === tenantId && a.charges_enabled,
    );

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
