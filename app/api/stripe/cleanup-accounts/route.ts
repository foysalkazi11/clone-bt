import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * GET /api/stripe/cleanup-accounts?tenantId=xxx&keep=acct_xxx
 *
 * Lists all connected accounts for a tenantId and shows which would be kept/deleted.
 * DRY RUN — does not delete anything.
 */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get("tenantId");
  const keep = searchParams.get("keep");

  if (!tenantId || !keep) {
    return NextResponse.json(
      { error: "Missing tenantId or keep parameter" },
      { status: 400 },
    );
  }

  try {
    const accounts = await getStripe().accounts.list({ limit: 100 });
    const matching = accounts.data.filter(
      (a) => a.metadata?.tenantId === tenantId,
    );

    const toKeep = matching.filter((a) => a.id === keep);
    const toDelete = matching.filter((a) => a.id !== keep);

    return NextResponse.json({
      tenantId,
      totalAccounts: accounts.data.length,
      matchingAccounts: matching.length,
      keep: toKeep.map((a) => ({
        id: a.id,
        name: a.business_profile?.name,
        chargesEnabled: a.charges_enabled,
        status: a.charges_enabled ? "active" : a.details_submitted ? "pending" : "restricted",
      })),
      willDelete: toDelete.map((a) => ({
        id: a.id,
        name: a.business_profile?.name,
        chargesEnabled: a.charges_enabled,
        status: a.charges_enabled ? "active" : a.details_submitted ? "pending" : "restricted",
      })),
      note: "This is a dry run. Use POST to actually delete.",
    });
  } catch (err) {
    console.error("Cleanup accounts error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list accounts" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/stripe/cleanup-accounts
 * Body: { tenantId: string, keep: string, limit?: number }
 *
 * Deletes connected accounts for the given tenantId EXCEPT the one specified in `keep`.
 * Processes `limit` accounts per call (default 3) to avoid Lambda timeouts.
 * Call repeatedly until remaining is 0.
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const { tenantId, keep, limit = 3 } = await req.json();

    if (!tenantId || !keep) {
      return NextResponse.json(
        { error: "Missing tenantId or keep" },
        { status: 400 },
      );
    }

    const accounts = await getStripe().accounts.list({ limit: 100 });
    const toDelete = accounts.data.filter(
      (a) => a.metadata?.tenantId === tenantId && a.id !== keep,
    );

    const batch = toDelete.slice(0, limit);
    const results: Array<{ id: string; status: string; error?: string }> = [];

    for (const acct of batch) {
      try {
        await getStripe().accounts.del(acct.id);
        results.push({ id: acct.id, status: "deleted" });
      } catch {
        // Express accounts can't be deleted — reject instead (disables the account)
        try {
          await getStripe().accounts.reject(acct.id, { reason: "other" });
          results.push({ id: acct.id, status: "rejected" });
        } catch (rejectErr) {
          const message = rejectErr instanceof Error ? rejectErr.message : "Unknown error";
          console.error(`Failed to delete/reject ${acct.id}:`, message);
          results.push({ id: acct.id, status: "failed", error: message });
        }
      }
    }

    return NextResponse.json({
      tenantId,
      kept: keep,
      deleted: results.filter((r) => r.status === "deleted").length,
      failed: results.filter((r) => r.status === "failed").length,
      remaining: toDelete.length - batch.length,
      results,
    });
  } catch (err) {
    console.error("Cleanup accounts error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Cleanup failed" },
      { status: 500 },
    );
  }
}
