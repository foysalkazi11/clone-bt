"use client";

import { useCallback, useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { useSearchParams } from "next/navigation";
import { GET_TENANT } from "@graphql/tenant.graphql";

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
): UseStripeConnectReturn => {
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

  // Query tenant data for stripe fields
  const { data: tenantData, error: tenantError, refetch: refetchTenant } = useQuery(GET_TENANT, {
    variables: { tenantId },
    skip: !tenantId,
    fetchPolicy: "cache-and-network",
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

  // Initialize from tenant query
  useEffect(() => {
    const tenant = tenantData?.getATenantByTenantId;
    if (!tenant && !tenantError) return;

    if (tenantError || !tenant) {
      // Query failed — stop loading, show not_connected so UI isn't stuck
      setState((prev) => ({ ...prev, loading: false }));
      return;
    }

    const status = deriveStatus(tenant);
    setState({
      status,
      stripeAccountId: tenant.stripeAccountId ?? null,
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Refresh status from Stripe via backend
  const refreshStatus = useCallback(async (overrideAccountId?: string): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    // Use REST endpoint directly (GQL mutations not yet deployed to production)
    try {
      const accountId = overrideAccountId || state.stripeAccountId;
      if (!accountId) {
        setState((prev) => ({ ...prev, loading: false }));
        return;
      }

      const res = await fetch(
        `/api/stripe/connect-onboarding?accountId=${accountId}`,
      );
      if (!res.ok) throw new Error("Failed to fetch account status");
      const data = await res.json();

      const status: ConnectStatus = data.chargesEnabled
        ? "active"
        : data.detailsSubmitted
          ? "pending"
          : "onboarding";

      setState({
        status,
        stripeAccountId: accountId,
        chargesEnabled: data.chargesEnabled ?? false,
        payoutsEnabled: data.payoutsEnabled ?? false,
        detailsSubmitted: data.detailsSubmitted ?? false,
        loading: false,
        error: null,
      });

      refetchTenant();
    } catch (err) {
      // Account is inaccessible (key rotated, account deleted, etc.)
      // Reset to not_connected so user can create a fresh account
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

      refetchTenant();
    }
  }, [
    tenantId,
    refetchTenant,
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
          returnPath,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Onboarding request failed");
      }

      const { accountId, onboardingUrl } = await res.json();

      // Save to tenant record via REST refetch (GQL editTenant triggers Apollo auth error)
      // The account ID will be persisted when refreshStatus runs after Stripe redirect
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
    returnPath,
  ]);

  return {
    ...state,
    startOnboarding,
    refreshStatus,
  };
};

export default useStripeConnect;
