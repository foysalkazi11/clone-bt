"use client";
import React, { useState, useEffect, useMemo } from "react";
import { faSackDollar } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { FormProvider, useForm } from "react-hook-form";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faTrash, faPen } from "@fortawesome/pro-solid-svg-icons";
import { saveEventConfig } from "utils/eventConfig";
import { useTenant } from "context/Tenant.context";
import { usePathname } from "next/navigation";
import { useQuery, useApolloClient } from "@apollo/client";
import { GET_TENANT } from "@graphql/tenant.graphql";
import { GET_ALL_SPACE_EVENTS } from "@graphql/event.graphql";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import useStripeConnect from "hooks/api/useStripeConnect";
import type { ConnectStatus } from "hooks/api/useStripeConnect";
import styles from "./page.module.scss";

const EventTabs = ["Tickets", "Donations"] as const;
const HubTabs = ["Payment", "Revenue"] as const;

// --- Sortable Transaction Table ---

type SortField = "attendeeName" | "attendeeEmail" | "type" | "amount" | "created";
type SortDir = "asc" | "desc";

interface Transaction {
  id: string;
  amount: number;
  currency?: string;
  created: string;
  type: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketTierName?: string;
  donorMessage?: string;
}

const SORT_LABELS: Record<SortField, string> = {
  attendeeName: "Name",
  attendeeEmail: "Email",
  type: "Type",
  amount: "Amount",
  created: "Date",
};

function useSortedTransactions(transactions: Transaction[], search: string, sortField: SortField, sortDir: SortDir): Transaction[] {
  return useMemo(() => {
    let filtered = transactions;
    if (search) {
      const q = search.toLowerCase();
      filtered = transactions.filter(
        (tx) =>
          tx.attendeeName?.toLowerCase().includes(q) ||
          tx.attendeeEmail?.toLowerCase().includes(q),
      );
    }
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === "amount") {
        cmp = a.amount - b.amount;
      } else if (sortField === "created") {
        cmp = new Date(a.created).getTime() - new Date(b.created).getTime();
      } else {
        const aVal = (a[sortField] ?? "").toLowerCase();
        const bVal = (b[sortField] ?? "").toLowerCase();
        cmp = aVal.localeCompare(bVal);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [transactions, search, sortField, sortDir]);
}

const SortHeader = ({ field, label, current, dir, onSort }: {
  field: SortField;
  label: string;
  current: SortField;
  dir: SortDir;
  onSort: (f: SortField) => void;
}): React.ReactElement => (
  <span
    onClick={() => onSort(field)}
    style={{ cursor: "pointer", userSelect: "none", display: "flex", alignItems: "center", gap: "4px" }}
  >
    {label}
    {current === field && (
      <span style={{ fontSize: "10px" }}>{dir === "asc" ? "\u25B2" : "\u25BC"}</span>
    )}
  </span>
);

interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  ageRange: string;
  color: string;
  features: string[];
  popular: boolean;
}

interface TierFormValues {
  name: string;
  description: string;
  price: string;
  ageRange: string;
  color: string;
  popular: boolean;
}

const tierFormDefaults: TierFormValues = {
  name: "",
  description: "",
  price: "0",
  ageRange: "",
  color: "#7c3aed",
  popular: false,
};

// --- Stripe Connect Status Components ---

const StatusBadge = ({ status }: { status: ConnectStatus }): React.ReactElement => {
  const config: Record<ConnectStatus, { label: string; className: string }> = {
    not_connected: { label: "Not Connected", className: styles.badge__notConnected },
    onboarding: { label: "Onboarding", className: styles.badge__onboarding },
    pending: { label: "In Review", className: styles.badge__pending },
    active: { label: "Active", className: styles.badge__active },
  };
  const { label, className } = config[status];
  return <span className={`${styles.badge} ${className}`}>{label}</span>;
};

const ConnectStepIndicator = ({ status }: { status: ConnectStatus }): React.ReactElement => {
  const steps = [
    { key: "connect", label: "Connect Account" },
    { key: "verify", label: "Verify Identity" },
    { key: "activate", label: "Start Accepting Payments" },
  ] as const;

  const activeIndex =
    status === "not_connected"
      ? 0
      : status === "onboarding"
        ? 1
        : status === "pending"
          ? 2
          : 3; // active = all complete

  return (
    <div className={styles.steps}>
      {steps.map((step, i) => {
        const isComplete = i < activeIndex;
        const isCurrent = i === activeIndex;
        return (
          <div
            key={step.key}
            className={`${styles.steps__item} ${isComplete ? styles["steps__item--complete"] : ""} ${isCurrent ? styles["steps__item--current"] : ""}`}
          >
            <div className={styles.steps__dot}>
              {isComplete ? (
                <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <span>{i + 1}</span>
              )}
            </div>
            <span className={styles.steps__label}>{step.label}</span>
            {i < steps.length - 1 && <div className={styles.steps__line} />}
          </div>
        );
      })}
    </div>
  );
};

const StripeConnectCard = (): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const pathname = usePathname();
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [userEmail, setUserEmail] = useState<string | undefined>();

  // Get logged-in user's email for Stripe account pre-fill
  useEffect(() => {
    import("aws-amplify/auth").then(({ fetchAuthSession }) =>
      fetchAuthSession().then((session) => {
        const email = session?.tokens?.idToken?.payload?.email as string | undefined;
        if (email) setUserEmail(email);
      }),
    ).catch(() => {});
  }, []);

  const {
    status,
    stripeAccountId,
    chargesEnabled,
    payoutsEnabled,
    loading,
    error,
    startOnboarding,
    refreshStatus,
    disconnect,
  } = useStripeConnect(tenantId, pathname, userEmail);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  const openExpressDashboard = async (): Promise<void> => {
    if (!stripeAccountId) return;
    setDashboardLoading(true);
    try {
      const res = await fetch("/api/stripe/express-login-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId: stripeAccountId }),
      });
      if (!res.ok) throw new Error("Failed to generate dashboard link");
      const { url } = await res.json();
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Express login link error:", err);
      // Fallback to direct URL pattern
      window.open(
        `https://connect.stripe.com/app/express#${stripeAccountId}/overview`,
        "_blank",
        "noopener,noreferrer",
      );
    } finally {
      setDashboardLoading(false);
    }
  };

  return (
    <div className={styles.connectCard}>
      {/* Header */}
      <div className={styles.connectCard__header}>
        <div className={styles.connectCard__titleRow}>
          <div className={styles.connectCard__stripeIcon}>
            <svg viewBox="0 0 28 28" width="28" height="28" fill="none">
              <rect width="28" height="28" rx="6" fill="#635BFF" />
              <path
                d="M13.3 11.2c0-.7.6-1 1.5-1 1.3 0 3 .4 4.3 1.1V7.5c-1.4-.6-2.9-.8-4.3-.8-3.5 0-5.9 1.8-5.9 4.9 0 4.8 6.6 4 6.6 6.1 0 .8-.7 1.1-1.7 1.1-1.5 0-3.4-.6-4.9-1.4v3.9c1.7.7 3.3 1 4.9 1 3.6 0 6.1-1.8 6.1-4.9-.1-5.2-6.6-4.3-6.6-6.2z"
                fill="#fff"
              />
            </svg>
          </div>
          <div>
            <h4 className={styles.connectCard__title}>Stripe Connect</h4>
            <p className={styles.connectCard__subtitle}>
              Accept payments across all your spaces
            </p>
          </div>
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Progress Steps */}
      <ConnectStepIndicator status={status} />

      {/* Content based on status */}
      <div className={styles.connectCard__body}>
        {loading ? (
          <div className={styles.connectCard__loading}>
            <div className={styles.spinner} />
            <span>Checking connection status...</span>
          </div>
        ) : status === "not_connected" ? (
          <>
            <div className={styles.connectCard__benefits}>
              <div className={styles.benefitItem}>
                <div className={styles.benefitItem__icon}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className={styles.benefitItem__title}>Credit & Debit Cards</div>
                  <div className={styles.benefitItem__desc}>Visa, Mastercard, Amex, and more</div>
                </div>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitItem__icon}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M17.924 2.617a.997.997 0 00-.215-.322l-.004-.004A.997.997 0 0017 2h-4a1 1 0 100 2h1.586l-3.293 3.293a1 1 0 001.414 1.414L16 5.414V7a1 1 0 102 0V3a.997.997 0 00-.076-.383z" />
                    <path d="M2 9.5A3.5 3.5 0 015.5 6H9a1 1 0 010 2H5.5A1.5 1.5 0 004 9.5v7A1.5 1.5 0 005.5 18h7a1.5 1.5 0 001.5-1.5V13a1 1 0 112 0v3.5a3.5 3.5 0 01-3.5 3.5h-7A3.5 3.5 0 012 16.5v-7z" />
                  </svg>
                </div>
                <div>
                  <div className={styles.benefitItem__title}>Digital Wallets</div>
                  <div className={styles.benefitItem__desc}>Apple Pay, Google Pay, Cash App</div>
                </div>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitItem__icon}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className={styles.benefitItem__title}>Automatic Payouts</div>
                  <div className={styles.benefitItem__desc}>Daily deposits to your bank account</div>
                </div>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitItem__icon}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className={styles.benefitItem__title}>Secure & Compliant</div>
                  <div className={styles.benefitItem__desc}>PCI DSS certified, 3D Secure, fraud protection</div>
                </div>
              </div>
            </div>
            <button
              type="button"
              className={styles.connectCard__primaryBtn}
              onClick={startOnboarding}
            >
              <svg viewBox="0 0 28 28" width="18" height="18" fill="none">
                <rect width="28" height="28" rx="6" fill="#fff" />
                <path
                  d="M13.3 11.2c0-.7.6-1 1.5-1 1.3 0 3 .4 4.3 1.1V7.5c-1.4-.6-2.9-.8-4.3-.8-3.5 0-5.9 1.8-5.9 4.9 0 4.8 6.6 4 6.6 6.1 0 .8-.7 1.1-1.7 1.1-1.5 0-3.4-.6-4.9-1.4v3.9c1.7.7 3.3 1 4.9 1 3.6 0 6.1-1.8 6.1-4.9-.1-5.2-6.6-4.3-6.6-6.2z"
                  fill="#635BFF"
                />
              </svg>
              Connect with Stripe
            </button>
            <p className={styles.connectCard__note}>
              You&apos;ll be redirected to Stripe to verify your identity and set up payouts.
              Takes about 5 minutes.
            </p>
          </>
        ) : status === "onboarding" ? (
          <>
            <div className={styles.connectCard__statusMessage}>
              <div className={styles.connectCard__statusIcon + " " + styles["connectCard__statusIcon--warning"]}>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h5>Finish Setting Up Your Account</h5>
                <p>You started the onboarding process but haven&apos;t completed it yet. Click below to continue where you left off.</p>
              </div>
            </div>
            <button
              type="button"
              className={styles.connectCard__primaryBtn}
              onClick={startOnboarding}
            >
              Continue Setup
            </button>
          </>
        ) : status === "pending" ? (
          <>
            <div className={styles.connectCard__statusMessage}>
              <div className={styles.connectCard__statusIcon + " " + styles["connectCard__statusIcon--info"]}>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h5>Account Under Review</h5>
                <p>Stripe is verifying your details. This usually takes a few minutes but can take up to 24 hours. We&apos;ll notify you when you&apos;re ready to accept payments.</p>
              </div>
            </div>
            <button
              type="button"
              className={styles.connectCard__secondaryBtn}
              onClick={refreshStatus}
            >
              Check Status
            </button>
          </>
        ) : (
          /* active */
          <>
            <div className={styles.connectCard__statusMessage}>
              <div className={styles.connectCard__statusIcon + " " + styles["connectCard__statusIcon--success"]}>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h5>Payments Active</h5>
                <p>Your Stripe account is fully set up. You can accept payments across all your event spaces.</p>
              </div>
            </div>
            <div className={styles.connectCard__capabilities}>
              <div className={styles.capabilityRow}>
                <span>Charges</span>
                <span className={chargesEnabled ? styles.capabilityRow__enabled : styles.capabilityRow__disabled}>
                  {chargesEnabled ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className={styles.capabilityRow}>
                <span>Payouts</span>
                <span className={payoutsEnabled ? styles.capabilityRow__enabled : styles.capabilityRow__disabled}>
                  {payoutsEnabled ? "Enabled" : "Disabled"}
                </span>
              </div>
              {stripeAccountId && (
                <div className={styles.capabilityRow}>
                  <span>Account ID</span>
                  <span className={styles.capabilityRow__muted}>{stripeAccountId}</span>
                </div>
              )}
            </div>
            <div className={styles.connectCard__actions}>
              <button
                type="button"
                className={styles.connectCard__secondaryBtn}
                onClick={openExpressDashboard}
                disabled={dashboardLoading}
              >
                {dashboardLoading ? "Opening…" : "Open Stripe Dashboard"}
              </button>
              <button
                type="button"
                className={styles.connectCard__ghostBtn}
                onClick={refreshStatus}
              >
                Refresh Status
              </button>
              {!confirmDisconnect ? (
                <button
                  type="button"
                  className={styles.connectCard__ghostBtn}
                  onClick={() => setConfirmDisconnect(true)}
                  style={{ color: "#dc2626" }}
                >
                  Disconnect
                </button>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <p style={{ fontSize: "0.813rem", color: "#6b7280", margin: 0, lineHeight: 1.4 }}>
                    This will unlink your Stripe account. You&apos;ll need to re-onboard with a new account.
                    If you just need to update your bank account or business type, use <strong>Open Stripe Dashboard</strong> instead.
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button
                      type="button"
                      className={styles.connectCard__ghostBtn}
                      onClick={async () => { await disconnect(); setConfirmDisconnect(false); }}
                      style={{ color: "#dc2626", fontWeight: 700 }}
                    >
                      Yes, Disconnect
                    </button>
                    <button
                      type="button"
                      className={styles.connectCard__ghostBtn}
                      onClick={() => setConfirmDisconnect(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {error && (
          <div className={styles.connectCard__error}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Platform Fee Info ---

const PlatformFeeInfo = (): React.ReactElement => {
  const feePercent = parseFloat(process.env.NEXT_PUBLIC_STRIPE_PLATFORM_FEE_PERCENT || "0");
  const stripeFixed = 0.30;
  const stripePercent = 2.9;
  const netOnHundred = (100 - (100 * feePercent / 100) - (100 * stripePercent / 100) - stripeFixed).toFixed(0);

  return (
    <div className={styles.feeInfo}>
      <h4 className={styles.feeInfo__title}>Platform Fees</h4>
      <p className={styles.feeInfo__desc}>
        BigTopa applies a small platform fee on each transaction to maintain the service.
      </p>
      <div className={styles.feeInfo__grid}>
        <div className={styles.feeInfo__item}>
          <span className={styles.feeInfo__rate}>{feePercent}%</span>
          <span className={styles.feeInfo__label}>Platform Fee</span>
        </div>
        <div className={styles.feeInfo__item}>
          <span className={styles.feeInfo__rate}>2.9% + 30¢</span>
          <span className={styles.feeInfo__label}>Stripe Processing</span>
        </div>
      </div>
      <p className={styles.feeInfo__example}>
        Example: On a $100 ticket, you receive ~${netOnHundred}.
      </p>
    </div>
  );
};

// --- Revenue Tab (Hub — all spaces) ---

type RevenueType = "ticket" | "donation" | "shop";

const TYPE_LABELS: Record<RevenueType | "all", string> = {
  all: "All",
  ticket: "Tickets",
  donation: "Donations",
  shop: "Shop",
};

interface HubRevenueData {
  totalRevenue: number;
  ticketRevenue: number;
  donationRevenue: number;
  shopRevenue: number;
  transactionCount: number;
  ticketCount: number;
  donationCount: number;
  shopCount: number;
  recentTransactions: Array<{
    id: string;
    amount: number;
    currency: string;
    created: string;
    description: string;
    attendeeName?: string;
    attendeeEmail?: string;
    spaceEventId?: string;
    type: RevenueType;
  }>;
}

const RevenueTab = (): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const client = useApolloClient();
  const [data, setData] = useState<HubRevenueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<RevenueType | "all">("all");
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("created");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (field: SortField): void => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  // Read stripe account from tenant record via GraphQL
  const { data: tenantData } = useQuery(GET_TENANT, {
    variables: { tenantId },
    skip: !tenantId,
  });

  // Get all spaces for this user — used to build event ID list
  const { data: spacesData } = useQuery(GET_MY_SPACES);

  useEffect(() => {
    const tenant = tenantData?.getATenantByTenantId;
    const accountId = tenant?.stripeAccountId;

    if (!tenantData || !spacesData) return; // Still loading
    if (!accountId) {
      setLoading(false);
      return;
    }

    // Build event IDs from all spaces: slug variants + actual event _ids
    const fetchRevenue = async (): Promise<void> => {
      const idSet = new Set<string>();
      const spaces = spacesData.getMySpaces ?? [];
      const year = new Date().getFullYear();

      for (const space of spaces) {
        // Add slug variants (catches mock/localStorage-based payments)
        const slug = space.slug || space._id;
        if (slug) {
          idSet.add(slug);
          idSet.add(`${slug}-${year}`);
        }

        // Query events for this space to get actual _ids
        // (catches GraphQL-originated payments that use event _id)
        try {
          const { data: evData } = await client.query({
            query: GET_ALL_SPACE_EVENTS,
            variables: { spaceId: space._id },
          });
          for (const ev of evData?.getAllSpaceEventsForASpace ?? []) {
            if (ev._id) idSet.add(ev._id);
          }
        } catch {
          // Space may not have events — continue
        }
      }

      const eventIdsParam = idSet.size > 0
        ? `&eventIds=${Array.from(idSet).join(",")}`
        : "";

      const res = await fetch(
        `/api/stripe/revenue?accountId=${accountId}&tenantId=${encodeURIComponent(tenantId)}${eventIdsParam}`,
      );
      const json = await res.json();
      if (!json.error) setData(json);
      setLoading(false);
    };

    fetchRevenue().catch(() => setLoading(false));
  }, [tenantData, spacesData, tenantId, client]);

  // Hooks must be called unconditionally — compute before early returns
  const typeFiltered = (data?.recentTransactions ?? []).filter((tx) =>
    filterType === "all" ? true : tx.type === filterType,
  );
  const hubTxMapped: Transaction[] = typeFiltered.map((tx) => ({
    id: tx.id,
    amount: tx.amount,
    currency: tx.currency,
    created: tx.created,
    type: tx.type,
    attendeeName: tx.attendeeName || "Anonymous",
    attendeeEmail: tx.attendeeEmail || "",
  }));
  const filteredTransactions = useSortedTransactions(hubTxMapped, search, sortField, sortDir);

  if (loading) {
    return (
      <div className={styles.monetize}>
        <div className={styles.connectCard__loading}>
          <div className={styles.spinner} />
          <span>Loading revenue data...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.monetize}>
        <div className={styles.section}>
          <h3 className={styles.section__title}>Revenue Overview</h3>
          <div className={styles.connectCard__statusMessage}>
            <div className={styles.connectCard__statusIcon + " " + styles["connectCard__statusIcon--info"]}>
              <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 000 16zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h5>Connect Stripe First</h5>
              <p>Revenue data will appear here once you connect your Stripe account in the Payment tab.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Determine which type filters to show (only those with data)
  const activeTypes: Array<RevenueType | "all"> = ["all"];
  if (data.ticketCount > 0) activeTypes.push("ticket");
  if (data.donationCount > 0) activeTypes.push("donation");
  if (data.shopCount > 0) activeTypes.push("shop");

  return (
    <div className={styles.monetize}>
      <div className={styles.section}>
        <h3 className={styles.section__title}>Revenue Overview</h3>
        <p className={styles.section__description}>
          Aggregated revenue across all spaces under this tenant.
        </p>

        <div className={styles.revenueSummary}>
          <div className={`${styles.revenueSummary__card} ${styles["revenueSummary__card--total"]}`}>
            <div className={styles.revenueSummary__value}>
              ${data.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={styles.revenueSummary__label}>Total Revenue</div>
          </div>
          <div className={styles.revenueSummary__card}>
            <div className={styles.revenueSummary__value}>
              ${data.ticketRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={styles.revenueSummary__label}>Tickets ({data.ticketCount})</div>
          </div>
          <div className={styles.revenueSummary__card}>
            <div className={styles.revenueSummary__value}>
              ${data.donationRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={styles.revenueSummary__label}>Donations ({data.donationCount})</div>
          </div>
          <div className={styles.revenueSummary__card}>
            <div className={styles.revenueSummary__value}>
              ${data.shopRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={styles.revenueSummary__label}>Shop ({data.shopCount})</div>
          </div>
        </div>

        {/* Transactions */}
        <div className={styles.transactionsSection}>
          <div className={styles.transactionsSection__header}>
            <h4 className={styles.transactionsSection__title}>Transactions</h4>
            {activeTypes.length > 2 && (
              <div className={styles.typeFilter}>
                {activeTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`${styles.typeFilter__btn} ${filterType === t ? styles["typeFilter__btn--active"] : ""}`}
                    onClick={() => setFilterType(t)}
                  >
                    {TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.txSearch}
          />

          {filteredTransactions.length > 0 ? (
            <div className={styles.txTable}>
              <div className={`${styles.txTable__row} ${styles["txTable__row--header"]}`}>
                {(["attendeeName", "attendeeEmail", "type", "amount", "created"] as SortField[]).map((f) => (
                  <SortHeader key={f} field={f} label={SORT_LABELS[f]} current={sortField} dir={sortDir} onSort={handleSort} />
                ))}
              </div>
              {filteredTransactions.map((tx) => (
                <div key={tx.id} className={styles.txTable__row}>
                  <span className={styles.txTable__name}>{tx.attendeeName}</span>
                  <span className={styles.txTable__email}>{tx.attendeeEmail}</span>
                  <span>
                    <span className={`${styles.txTable__typeBadge} ${tx.type === "donation" ? styles["txTable__typeBadge--donation"] : styles["txTable__typeBadge--ticket"]}`}>
                      {TYPE_LABELS[tx.type as RevenueType] || tx.type}
                    </span>
                  </span>
                  <span className={styles.txTable__amount}>${tx.amount.toFixed(2)}</span>
                  <span className={styles.txTable__date}>{new Date(tx.created).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <svg width="40" height="40" viewBox="0 0 20 20" fill="currentColor" className={styles.emptyState__icon}>
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <p>No transactions yet</p>
              <span>Revenue from ticket sales, donations, and shop purchases will appear here.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Event Revenue Dashboard ---

interface EventRevenueData {
  totalRevenue: number;
  ticketRevenue: number;
  donationRevenue: number;
  ticketCount: number;
  donationCount: number;
  transactionCount: number;
  transactions: Array<{
    id: string;
    amount: number;
    currency: string;
    created: string;
    type: "ticket" | "donation";
    attendeeName: string;
    attendeeEmail: string;
    ticketTierName?: string;
    donorMessage?: string;
  }>;
}

const EventRevenueDashboard = ({ spaceId }: { spaceId: string }): React.ReactElement => {
  const [data, setData] = useState<EventRevenueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<"all" | "ticket" | "donation">("all");
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("created");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (field: SortField): void => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  useEffect(() => {
    if (!spaceId) {
      setLoading(false);
      return;
    }

    fetch(`/api/stripe/event-revenue?spaceEventId=${encodeURIComponent(spaceId)}`)
      .then((res) => res.json())
      .then((json) => {
        if (!json.error) setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [spaceId]);

  // Hooks must be called unconditionally — compute before early returns
  const revenue = data?.totalRevenue ?? 0;
  const ticketRev = data?.ticketRevenue ?? 0;
  const donationRev = data?.donationRevenue ?? 0;
  const ticketCount = data?.ticketCount ?? 0;
  const donationCount = data?.donationCount ?? 0;

  const typeFiltered = (data?.transactions ?? []).filter((tx) =>
    filterType === "all" ? true : tx.type === filterType,
  );
  const filteredTransactions = useSortedTransactions(typeFiltered, search, sortField, sortDir);

  if (loading) {
    return (
      <div className={styles.connectCard__loading}>
        <div className={styles.spinner} />
        <span>Loading revenue data...</span>
      </div>
    );
  }

  return (
    <>
      {/* Summary Cards */}
      <div className={styles.revenueSummary}>
        <div className={`${styles.revenueSummary__card} ${styles["revenueSummary__card--total"]}`}>
          <div className={styles.revenueSummary__value}>
            ${revenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={styles.revenueSummary__label}>Total Revenue</div>
        </div>
        <div className={styles.revenueSummary__card}>
          <div className={styles.revenueSummary__value}>
            ${ticketRev.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={styles.revenueSummary__label}>
            Tickets ({ticketCount})
          </div>
        </div>
        <div className={styles.revenueSummary__card}>
          <div className={styles.revenueSummary__value}>
            ${donationRev.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={styles.revenueSummary__label}>
            Donations ({donationCount})
          </div>
        </div>
      </div>

      {/* Stripe Connection Status */}
      <ConnectStatusBanner />

      {/* Transactions */}
      <div className={styles.transactionsSection}>
        <div className={styles.transactionsSection__header}>
          <h4 className={styles.transactionsSection__title}>Transactions</h4>
          <div className={styles.typeFilter}>
            {(["all", "ticket", "donation"] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={`${styles.typeFilter__btn} ${filterType === t ? styles["typeFilter__btn--active"] : ""}`}
                onClick={() => setFilterType(t)}
              >
                {t === "all" ? "All" : t === "ticket" ? "Tickets" : "Donations"}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.txSearch}
        />

        {filteredTransactions.length > 0 ? (
          <div className={styles.txTable}>
            <div className={`${styles.txTable__row} ${styles["txTable__row--header"]}`}>
              {(["attendeeName", "attendeeEmail", "type", "amount", "created"] as SortField[]).map((f) => (
                <SortHeader key={f} field={f} label={SORT_LABELS[f]} current={sortField} dir={sortDir} onSort={handleSort} />
              ))}
            </div>
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className={styles.txTable__row}>
                <span className={styles.txTable__name}>{tx.attendeeName}</span>
                <span className={styles.txTable__email}>{tx.attendeeEmail}</span>
                <span>
                  <span className={`${styles.txTable__typeBadge} ${tx.type === "donation" ? styles["txTable__typeBadge--donation"] : styles["txTable__typeBadge--ticket"]}`}>
                    {tx.type === "donation" ? "Donation" : "Ticket"}
                  </span>
                </span>
                <span className={styles.txTable__amount}>${tx.amount.toFixed(2)}</span>
                <span className={styles.txTable__date}>{new Date(tx.created).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <svg width="40" height="40" viewBox="0 0 20 20" fill="currentColor" className={styles.emptyState__icon}>
              <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <p>No transactions yet</p>
            <span>Revenue from ticket sales and donations will appear here.</span>
          </div>
        )}
      </div>
    </>
  );
};

const ConnectStatusBanner = (): React.ReactElement | null => {
  const { id: tenantId } = useTenant();
  const { data: tenantData, loading: tenantLoading } = useQuery(GET_TENANT, {
    variables: { tenantId },
    skip: !tenantId,
  });

  if (tenantLoading) return null;

  const connected = !!tenantData?.getATenantByTenantId?.stripeChargesEnabled;

  if (connected) {
    return (
      <div className={styles.connectBanner + " " + styles["connectBanner--active"]}>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <span>Stripe Connected — payments flow directly to your bank account</span>
      </div>
    );
  }

  return (
    <div className={styles.connectBanner + " " + styles["connectBanner--warning"]}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      <span>Stripe not connected — payments go to the platform. Connect Stripe in Hub Settings to receive funds directly.</span>
    </div>
  );
};

// --- Main Component ---

const SpaceMonetize = (): React.ReactElement => {
  const { space } = useSpace();
  const isCommunitySpace = space.spaceType === SpaceType.Community;
  const isHub = space.spaceType === SpaceType.All;

  const [eventTabValue, setEventTabValue] = useState<(typeof EventTabs)[number]>("Tickets");
  const [hubTabValue, setHubTabValue] = useState<(typeof HubTabs)[number]>("Payment");

  const [tiers, setTiers] = useState<TicketTier[]>([]);
  const [showTierForm, setShowTierForm] = useState(false);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [featureInput, setFeatureInput] = useState("");
  const [features, setFeatures] = useState<string[]>([]);

  const [showDonorAmounts, setShowDonorAmounts] = useState(true);
  const [donationsEnabled, setDonationsEnabled] = useState(true);
  const [donorMessages, setDonorMessages] = useState(true);

  // Query events for this space — needed to build comprehensive event ID list
  // for the revenue search (payments may use _id, slug, or slug-with-year)
  const { data: eventsData } = useQuery(GET_ALL_SPACE_EVENTS, {
    variables: { spaceId: space._id },
    skip: !isCommunitySpace,
  });

  // Save monetize config to localStorage for landing page bridge
  useEffect(() => {
    if (!isCommunitySpace) return;
    const eventId = space.slug || space._id;
    if (!eventId) return;

    saveEventConfig(eventId, {
      monetize: {
        ticketTiers: tiers.map((t) => ({
          ...t,
          ageRange: t.ageRange || undefined,
        })),
        donationsEnabled,
        showDonorAmounts,
        donorMessages,
      },
    });
  }, [tiers, donationsEnabled, showDonorAmounts, donorMessages, isCommunitySpace, space.slug, space._id]);

  const tierMethods = useForm<TierFormValues>({
    defaultValues: tierFormDefaults,
  });

  const addFeature = (): void => {
    if (featureInput.trim()) {
      setFeatures((prev) => [...prev, featureInput.trim()]);
      setFeatureInput("");
    }
  };

  const removeFeature = (index: number): void => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveTier = (data: TierFormValues): void => {
    const tier: TicketTier = {
      id: editingTierId || `tier-${Date.now()}`,
      name: data.name,
      description: data.description,
      price: parseFloat(data.price) || 0,
      ageRange: data.ageRange,
      color: data.color,
      features: [...features],
      popular: data.popular,
    };

    if (editingTierId) {
      setTiers((prev) => prev.map((t) => (t.id === editingTierId ? tier : t)));
    } else {
      setTiers((prev) => [...prev, tier]);
    }

    resetTierForm();
  };

  const resetTierForm = (): void => {
    setShowTierForm(false);
    setEditingTierId(null);
    setFeatures([]);
    setFeatureInput("");
    tierMethods.reset(tierFormDefaults);
  };

  const editTier = (tier: TicketTier): void => {
    setEditingTierId(tier.id);
    setFeatures(tier.features);
    tierMethods.reset({
      name: tier.name,
      description: tier.description,
      price: tier.price.toString(),
      ageRange: tier.ageRange,
      color: tier.color,
      popular: tier.popular,
    });
    setShowTierForm(true);
  };

  const deleteTier = (id: string): void => {
    setTiers((prev) => prev.filter((t) => t.id !== id));
  };

  if (isHub) {
    return (
      <SettingPageWrapper
        headerProps={{
          middleIcon: faSackDollar,
          middleText: "Monetize",
        }}
      >
        <TabMenu
          fluid
          className="mt-5 ml-5 mr-5"
          variant="outlined"
          size="normal"
          menus={HubTabs}
          value={hubTabValue}
          setTabValue={setHubTabValue}
        >
          {/* Payment Tab */}
          <TabContent id="Payment" value={hubTabValue} className="mt-8">
            <div className={styles.monetize}>
              <div className={styles.section}>
                <h3 className={styles.section__title}>Payment Integration</h3>
                <p className={styles.section__description}>
                  Connect Stripe to accept payments across all your spaces. Stripe handles credit cards, debit cards, Apple Pay, Google Pay, and 100+ payment methods.
                </p>
                <StripeConnectCard />
                <PlatformFeeInfo />
              </div>
            </div>
          </TabContent>

          {/* Revenue Tab */}
          <TabContent id="Revenue" value={hubTabValue} className="mt-8">
            <RevenueTab />
          </TabContent>
        </TabMenu>
      </SettingPageWrapper>
    );
  }

  if (!isCommunitySpace) {
    return (
      <SettingPageWrapper
        headerProps={{
          middleIcon: faSackDollar,
          middleText: "Monetize",
        }}
      >
        <div className={styles.monetize}>
          <p>Monetization settings for this space.</p>
        </div>
      </SettingPageWrapper>
    );
  }

  // Event spaces: revenue dashboard
  // Build comprehensive ID list — payments may have been created with:
  //   - slug (e.g. "meeks-reunion") — from mock/localStorage events
  //   - slug-with-year (e.g. "meeks-reunion-2026") — from mock data
  //   - event _id (e.g. "69bcd87e50373e66c10519ac") — from GraphQL events
  const slug = space.slug || space._id;
  const year = new Date().getFullYear();
  const idSet = new Set([slug, `${slug}-${year}`]);
  // Add actual event _ids from GraphQL
  const spaceEvents = eventsData?.getAllSpaceEventsForASpace ?? [];
  for (const ev of spaceEvents) {
    if (ev._id) idSet.add(ev._id);
  }
  const eventIds = Array.from(idSet).join(",");

  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faSackDollar,
        middleText: "Monetize",
      }}
    >
      <div className={styles.monetize}>
        <div className={styles.section}>
          <h3 className={styles.section__title}>Event Revenue</h3>
          <p className={styles.section__description}>
            Revenue from ticket sales and donations for this event. Manage ticket tiers and donation settings in <strong>Events</strong> settings.
          </p>
          <EventRevenueDashboard spaceId={eventIds} />
        </div>
      </div>
    </SettingPageWrapper>
  );
};

export default SpaceMonetize;
