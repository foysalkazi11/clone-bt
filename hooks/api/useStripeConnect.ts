import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export type ConnectStatus = "not_connected" | "onboarding" | "pending" | "active";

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

const STORAGE_KEY = "bigtopa_stripe_connect";

interface StoredConnect {
  tenantId: string;
  stripeAccountId: string;
  status: ConnectStatus;
}

/**
 * Hook for Stripe Connect onboarding and status management.
 *
 * Flow:
 * 1. Check localStorage for existing account (pre-GraphQL bridge)
 * 2. If account exists, poll status from Stripe API
 * 3. On "Connect" click, create account + redirect to Stripe hosted onboarding
 * 4. On return from Stripe, refresh status
 *
 * Once backend adds stripeAccountId to Tenant type, replace localStorage
 * with a GraphQL query.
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

  // Load stored account ID
  const getStoredAccount = useCallback((): StoredConnect | null => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data: StoredConnect = JSON.parse(raw);
      return data.tenantId === tenantId ? data : null;
    } catch {
      return null;
    }
  }, [tenantId]);

  const saveAccount = useCallback(
    (accountId: string, status: ConnectStatus): void => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ tenantId, stripeAccountId: accountId, status }),
      );
    },
    [tenantId],
  );

  // Fetch live status from Stripe
  const fetchStatus = useCallback(
    async (accountId: string): Promise<void> => {
      try {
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

        saveAccount(accountId, status);

        setState({
          status,
          stripeAccountId: accountId,
          chargesEnabled: data.chargesEnabled ?? false,
          payoutsEnabled: data.payoutsEnabled ?? false,
          detailsSubmitted: data.detailsSubmitted ?? false,
          loading: false,
          error: null,
        });
      } catch (err) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : "Status check failed",
        }));
      }
    },
    [saveAccount],
  );

  // Initialize — check stored account + handle Stripe return redirect
  useEffect(() => {
    const stored = getStoredAccount();
    const stripeConnect = searchParams.get("stripe_connect");

    if (stored?.stripeAccountId) {
      // Existing account — fetch live status (especially after return from Stripe)
      fetchStatus(stored.stripeAccountId);
    } else if (stripeConnect) {
      // Edge case: returned from Stripe but no stored account
      setState((prev) => ({ ...prev, loading: false }));
    } else {
      setState((prev) => ({ ...prev, loading: false }));
    }
  }, [getStoredAccount, fetchStatus, searchParams]);

  // Start onboarding — creates account + redirects to Stripe
  const startOnboarding = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const stored = getStoredAccount();

      const res = await fetch("/api/stripe/connect-onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId,
          stripeAccountId: stored?.stripeAccountId,
          returnPath,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Onboarding request failed");
      }

      const { accountId, onboardingUrl } = await res.json();

      // Store account ID before redirect
      saveAccount(accountId, "onboarding");

      // Redirect to Stripe hosted onboarding
      window.location.href = onboardingUrl;
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Onboarding failed",
      }));
    }
  }, [tenantId, returnPath, getStoredAccount, saveAccount]);

  // Manual refresh
  const refreshStatus = useCallback(async (): Promise<void> => {
    const stored = getStoredAccount();
    if (stored?.stripeAccountId) {
      setState((prev) => ({ ...prev, loading: true }));
      await fetchStatus(stored.stripeAccountId);
    }
  }, [getStoredAccount, fetchStatus]);

  return {
    ...state,
    startOnboarding,
    refreshStatus,
  };
};

export default useStripeConnect;
