// Shared Stripe utility — extracts stripeAccountId from a prefetched tenant record.
//
// Both useEventCheckout and useShopCheckout call useQuery(GET_TENANT) to fetch
// tenant data, then pass the result here so neither hook duplicates this logic.
//
// Handles both authenticated pages (real tenantId) and public event pages
// where the URL segment is a space slug. On public pages the tenant query
// returns null — this function returns undefined gracefully.

import type { GetATenantByTenantIdQuery } from "@type/graphql";

/**
 * Resolves the Stripe Connected Account ID from a prefetched tenant record.
 *
 * @param tenantData - Result from useQuery(GET_TENANT). May be undefined when
 *                     tenantIdHint is a space slug (public event pages).
 * @returns The Stripe connected account ID if available and charges enabled,
 *          otherwise undefined.
 */
export function resolveConnectedAccount(
  tenantData: GetATenantByTenantIdQuery | undefined,
): string | undefined {
  const tenant = tenantData?.getATenantByTenantId;
  if (tenant?.stripeChargesEnabled && tenant?.stripeAccountId) {
    return tenant.stripeAccountId;
  }
  return undefined;
}
