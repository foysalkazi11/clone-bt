"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useSearchParams } from "next/navigation";
import { GET_TENANT, EDIT_TENANT, DISCONNECT_STRIPE_CONNECT } from "@graphql/tenant.graphql";
import { useTenant } from "context/Tenant.context";

export type ConnectStatus =
  | "not_connected"
  | "onboarding"
  | "pending"
  | "active";

interface StripeConnectState {
  status: ConnectStatus;
  stripeAccountId: string | null;
  chargesEnabled: boolean;
  payoutsEnabled: boolean;
  detailsSubmitted: boolean;
  loading: boolean;
  error: string | null;
}

interface UseStripeConnectReturn extends StripeConnectState {
  startOnboarding: () => Promise<void>;
  refreshStatus: () => Promise<void>;
  disconnect: () => Promise<void>;
}

/**
 * Hook for Stripe Connect onboarding and status management.
 *
 * Reads stripe fields from the Tenant record via GraphQL (GET_TENANT).
 * Uses backend mutations for account creation and status refresh.
 * Falls back to REST endpoints when GQL mutations aren't available.
 */
export const useStripeConnect = (
  tenantId: string,
  returnPath: string,
  userEmail?: string,
): UseStripeConnectReturn => {
  const { name: tenantName, slug: tenantSlug } = useTenant();
  const searchParams = useSearchParams();

  const [state, setState] = useState<StripeConnectState>({
    status: "not_connected",
    stripeAccountId: null,
    chargesEnabled: false,
    payoutsEnabled: false,
    detailsSubmitted: false,
    loading: true,
    error: null,
  });

  // Prevent tenant query from overwriting state set by refreshStatus
  const refreshedFromStripe = useRef(false);

  // Mutation to persist stripe fields — uses Cognito auth (user is logged in on settings page)
  const [editTenant] = useMutation(EDIT_TENANT);
  const [disconnectStripe] = useMutation(DISCONNECT_STRIPE_CONNECT);

  // Query tenant data for stripe fields
  const { data: tenantData, error: tenantError, refetch: refetchTenant } = useQuery(GET_TENANT, {
    variables: { tenantId },
    skip: !tenantId,
    fetchPolicy: "cache-and-network",
    errorPolicy: "ignore",
  });


  // Derive status from tenant data
  const deriveStatus = useCallback(
    (tenant: {
      stripeAccountId?: string | null;
      stripeChargesEnabled?: boolean | null;
      stripeDetailsSubmitted?: boolean | null;
      stripePayoutsEnabled?: boolean | null;
    }): ConnectStatus => {
      if (!tenant.stripeAccountId) return "not_connected";
      if (tenant.stripeChargesEnabled) return "active";
      if (tenant.stripeDetailsSubmitted) return "pending";
      return "onboarding";
    },
    [],
  );

  // Initialize from tenant query — skip if refreshStatus already set state from Stripe
  useEffect(() => {
    if (refreshedFromStripe.current) return;

    const tenant = tenantData?.getATenantByTenantId;
    if (!tenant && !tenantError) return;

    if (tenantError || !tenant) {
      setState((prev) => ({ ...prev, loading: false }));
      return;
    }

    // Ensure stripeAccountId is a string — backend may return unexpected shape
    const rawAccountId = tenant.stripeAccountId;
    const accountIdStr = typeof rawAccountId === "string" ? rawAccountId
      : rawAccountId && typeof rawAccountId === "object" ? (rawAccountId as Record<string, unknown>).S as string ?? JSON.stringify(rawAccountId)
      : null;

    const status = deriveStatus({ ...tenant, stripeAccountId: accountIdStr });
    setState({
      status,
      stripeAccountId: accountIdStr,
      chargesEnabled: !!tenant.stripeChargesEnabled,
      payoutsEnabled: !!tenant.stripePayoutsEnabled,
      detailsSubmitted: !!tenant.stripeDetailsSubmitted,
      loading: false,
      error: null,
    });
  }, [tenantData, tenantError, deriveStatus]);

  // Handle return from Stripe onboarding redirect
  useEffect(() => {
    const stripeConnect = searchParams.get("stripe_connect");
    const accountIdParam = searchParams.get("accountId");
    if (stripeConnect === "return") {
      // Returned from Stripe — refresh status, use accountId from URL if available
      refreshStatus(accountIdParam ?? undefined);
    } else if (stripeConnect === "refresh") {
      // Account Link expired or was invalid — restart onboarding to generate a new link.
      // The accountId is preserved so we resume the same Express account.
      startOnboarding();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Refresh status from Stripe via backend
  const refreshStatus = useCallback(async (overrideAccountId?: string): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Ensure accountId is always a string — backend may return object shape
      const rawId = overrideAccountId || state.stripeAccountId;
      let accountId: string | null = typeof rawId === "string" ? rawId : null;

      // If no valid account ID, try to find it from Stripe by tenantId
      if (!accountId && tenantId) {
        try {
          const lookupRes = await fetch(`/api/stripe/debug-resolve?tenantId=${encodeURIComponent(tenantId)}`);
          if (lookupRes.ok) {
            const lookupData = await lookupRes.json();
            accountId = lookupData.resolvedAccount?.id ?? null;
          }
        } catch {
          // Non-critical — fall through
        }
      }

      if (!accountId) {
        setState((prev) => ({ ...prev, loading: false }));
        return;
      }

      const res = await fetch(
        `/api/stripe/connect-onboarding?accountId=${encodeURIComponent(accountId)}`,
      );
      if (!res.ok) throw new Error("Failed to fetch account status");
      const data = await res.json();

      const status: ConnectStatus = data.chargesEnabled
        ? "active"
        : data.detailsSubmitted
          ? "pending"
          : "onboarding";

      // Mark that we got authoritative state from Stripe — don't let tenant query overwrite
      refreshedFromStripe.current = true;

      setState({
        status,
        stripeAccountId: accountId,
        chargesEnabled: data.chargesEnabled ?? false,
        payoutsEnabled: data.payoutsEnabled ?? false,
        detailsSubmitted: data.detailsSubmitted ?? false,
        loading: false,
        error: null,
      });

      // Persist stripe fields to tenant record via Apollo (Cognito auth)
      try {
        await editTenant({
          variables: {
            input: {
              editId: tenantId,
              editableObject: {
                stripeAccountId: accountId,
                stripeAccountStatus: status,
                stripeChargesEnabled: data.chargesEnabled ?? false,
                stripePayoutsEnabled: data.payoutsEnabled ?? false,
                stripeDetailsSubmitted: data.detailsSubmitted ?? false,
                stripeOnboardingComplete: data.chargesEnabled ?? false,
              },
            },
          },
        });
        refetchTenant();
      } catch {
        // Non-critical — local state is correct, tenant will be updated on next webhook
        console.warn("Could not persist stripe status to tenant record");
      }
    } catch (err) {
      console.warn("Stripe account inaccessible, resetting:", err);

      setState({
        status: "not_connected",
        stripeAccountId: null,
        chargesEnabled: false,
        payoutsEnabled: false,
        detailsSubmitted: false,
        loading: false,
        error: null,
      });
    }
  }, [
    tenantId,
    refetchTenant,
    editTenant,
    state.stripeAccountId,
  ]);

  // Start onboarding — creates account + redirects to Stripe
  const startOnboarding = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Use REST endpoint directly (GQL mutations not yet deployed to production)
      const res = await fetch("/api/stripe/connect-onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId,
          tenantName: tenantName || undefined,
          tenantSlug: tenantSlug || undefined,
          email: userEmail || undefined,
          businessType: "individual",
          country: "US",
          stripeAccountId: state.stripeAccountId || undefined,
          returnPath,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Onboarding request failed");
      }

      const { accountId, onboardingUrl } = await res.json();

      // Persist accountId to tenant BEFORE redirect so we don't create duplicates
      try {
        await editTenant({
          variables: {
            input: {
              editId: tenantId,
              editableObject: {
                stripeAccountId: accountId,
                stripeAccountStatus: "onboarding",
              },
            },
          },
        });
      } catch {
        // Non-critical for redirect — also save via REST as fallback
        try {
          await fetch("/api/stripe/save-connect-status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tenantId,
              stripeAccountId: accountId,
              stripeAccountStatus: "onboarding",
            }),
          });
        } catch {
          // Last resort — at least update local state so retry reuses the account
        }
      }

      // Update local state before redirect
      setState((prev) => ({
        ...prev,
        stripeAccountId: accountId,
        status: "onboarding",
      }));

      window.location.href = onboardingUrl;
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Onboarding failed",
      }));
    }
  }, [
    tenantId,
    tenantName,
    tenantSlug,
    userEmail,
    editTenant,
    state.stripeAccountId,
    returnPath,
  ]);

  const disconnect = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      await disconnectStripe();
      refreshedFromStripe.current = true;
      setState({
        status: "not_connected",
        stripeAccountId: null,
        chargesEnabled: false,
        payoutsEnabled: false,
        detailsSubmitted: false,
        loading: false,
        error: null,
      });
      refetchTenant();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Disconnect failed",
      }));
    }
  }, [disconnectStripe, refetchTenant]);

  return {
    ...state,
    startOnboarding,
    refreshStatus,
    disconnect,
  };
};

export default useStripeConnect;
