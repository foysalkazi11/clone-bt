"use client";

import { useCallback, useEffect, useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { useSearchParams } from "next/navigation";
import { GET_TENANT } from "@graphql/tenant.graphql";
import { EDIT_TENANT } from "@graphql/tenant.graphql";
import {
  CREATE_STRIPE_CONNECT_ACCOUNT,
  GET_STRIPE_CONNECT_ONBOARDING_LINK,
  GET_STRIPE_CONNECT_STATUS,
} from "@graphql/monetize.graphql";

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

  // GQL mutations
  const [createConnectAccount] = useMutation(CREATE_STRIPE_CONNECT_ACCOUNT);
  const [getOnboardingLink] = useMutation(GET_STRIPE_CONNECT_ONBOARDING_LINK);
  const [getConnectStatus] = useMutation(GET_STRIPE_CONNECT_STATUS);
  const [editTenant] = useMutation(EDIT_TENANT);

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

    try {
      // Try GQL mutation first
      const { data } = await getConnectStatus();
      const result = data?.getStripeConnectStatus;

      if (result) {
        const status: ConnectStatus = result.chargesEnabled
          ? "active"
          : result.detailsSubmitted
            ? "pending"
            : result.accountId
              ? "onboarding"
              : "not_connected";

        // Persist to tenant record
        await editTenant({
          variables: {
            input: {
              editId: tenantId,
              editableObject: {
                stripeAccountId: result.accountId,
                stripeAccountStatus: status,
                stripeChargesEnabled: result.chargesEnabled,
                stripePayoutsEnabled: result.payoutsEnabled,
                stripeDetailsSubmitted: result.detailsSubmitted,
                stripeOnboardingComplete: result.onboardingComplete,
              },
            },
          },
        });

        setState({
          status,
          stripeAccountId: result.accountId ?? null,
          chargesEnabled: result.chargesEnabled,
          payoutsEnabled: result.payoutsEnabled,
          detailsSubmitted: result.detailsSubmitted,
          loading: false,
          error: null,
        });

        // Refresh Apollo cache
        refetchTenant();
        return;
      }
    } catch {
      // GQL not available — fall back to REST
    }

    // Fallback: use REST endpoint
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

      // Persist to tenant record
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
            },
          },
        },
      }).catch(() => {});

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

      // Clear the stale account from tenant record
      await editTenant({
        variables: {
          input: {
            editId: tenantId,
            editableObject: {
              stripeAccountId: null,
              stripeAccountStatus: "not_connected",
              stripeChargesEnabled: false,
              stripePayoutsEnabled: false,
              stripeDetailsSubmitted: false,
            },
          },
        },
      }).catch(() => {});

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
    getConnectStatus,
    editTenant,
    tenantId,
    refetchTenant,
    state.stripeAccountId,
  ]);

  // Start onboarding — creates account + redirects to Stripe
  const startOnboarding = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const returnUrl = `${origin}${returnPath}?stripe_connect=return`;
    const refreshUrl = `${origin}${returnPath}?stripe_connect=refresh`;

    try {
      if (state.stripeAccountId) {
        // Existing account — get a fresh onboarding link
        try {
          const { data } = await getOnboardingLink({
            variables: { refreshUrl, returnUrl },
          });
          const url = data?.getStripeConnectOnboardingLink;
          if (url) {
            window.location.href = url;
            return;
          }
        } catch {
          // Fall through to REST
        }
      } else {
        // New account — create via GQL
        try {
          const { data } = await createConnectAccount({
            variables: { refreshUrl, returnUrl },
          });
          const result = data?.createStripeConnectAccount;
          if (result) {
            // Save to tenant record
            await editTenant({
              variables: {
                input: {
                  editId: tenantId,
                  editableObject: {
                    stripeAccountId: result.accountId,
                    stripeAccountStatus: "onboarding",
                  },
                },
              },
            });

            window.location.href = result.onboardingUrl;
            return;
          }
        } catch {
          // Fall through to REST
        }
      }

      // Fallback: REST endpoint — always create fresh (don't pass stale account)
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

      // Save to tenant record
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
      }).catch(() => {
        // If GQL fails, that's ok — REST already created the account
      });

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
    state.stripeAccountId,
    createConnectAccount,
    getOnboardingLink,
    editTenant,
  ]);

  return {
    ...state,
    startOnboarding,
    refreshStatus,
  };
};

export default useStripeConnect;
