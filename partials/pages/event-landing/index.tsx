"use client";

import { useCallback, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { EventData, TabId, AttendeeViewMode } from "data/events/types";
import { useEventConfig } from "hooks/utils/useEventConfig";
import { useEventRegistrations } from "hooks/api/useEventRegistrations";
import { resolveStatToken } from "utils/eventConfig";
import EventHero from "./partials/EventHero";
import EventOverview from "./partials/EventOverview";
import EventSchedule from "./partials/EventSchedule";
import EventTickets from "./partials/EventTickets";
import EventAttendees from "./partials/EventAttendees";
import EventDonors from "./partials/EventDonors";
import EventShop from "./partials/EventShop";
import EventFooter from "./partials/EventFooter";
import EventGallery from "./partials/EventGallery";
import { useEventAccess } from "./partials/useEventAccess";
import { useCart } from "hooks/api/useCart";
import styles from "./index.module.scss";

interface EventLandingPageProps {
  event: EventData;
  /** Resolved server-side — true when the current user has Owner/Admin/Organizer/Facilitator role in any tenant */
  isFacilitator?: boolean;
}

type TabCountOverrides = { attendeeCount?: number; donorCount?: number; cartItemCount?: number };
type TabDef = { id: TabId; label: string; icon: React.ReactNode; count?: (e: EventData, overrides: TabCountOverrides) => number; hideIfZero?: boolean };

const ALL_TABS: TabDef[] = [
  {
    id: "overview",
    label: "Overview",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "schedule",
    label: "Schedule",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "tickets",
    label: "Tickets",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
      </svg>
    ),
  },
  {
    id: "attendees",
    label: "Attendees",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    count: (_e, o) => o.attendeeCount ?? 0,
  },
  {
    id: "donors",
    label: "Donors",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    count: (_e, o) => o.donorCount ?? 0,
  },
  {
    id: "shop",
    label: "Swag Shop",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    count: (_e, o) => o.cartItemCount ?? 0,
    hideIfZero: true,
  },
];

const VIEW_MODE_LABELS: Record<AttendeeViewMode, string> = {
  facilitator: "Facilitator View",
  attendee: "Attendee View",
  public: "Public View",
};

const EventLandingPage = ({ event: baseEvent, isFacilitator = false }: EventLandingPageProps): React.ReactElement => {
  const event = useEventConfig(baseEvent);
  const hasShop = (
    (event.shopCampaignIds?.length ?? 0) > 0 ||
    (event.shopCampaigns?.length ?? 0) > 0
  ) && !!event.spaceId;
  const { itemCount: cartItemCount } = useCart();
  const TABS = ALL_TABS.filter((t) => t.id !== "shop" || hasShop);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const tabNavRef = useRef<HTMLElement>(null);

  const scrollToTabs = useCallback((): void => {
    tabNavRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  const { hasAccess, verifyCode } = useEventAccess(event.id, event.accessCode);
  const [viewMode, setViewMode] = useState<AttendeeViewMode>(isFacilitator ? "facilitator" : "attendee");
  const { attendees, donors, hasLiveAttendees, hasLiveDonors, refetch: refetchRegistrations } = useEventRegistrations(
    event.id,
    event.attendees,
    event.donors,
  );
  const [refetchSignal, setRefetchSignal] = useState(0);

  // Live counts reported by child components (source of truth — from Stripe REST)
  const [childAttendeeCount, setChildAttendeeCount] = useState<number | undefined>(undefined);
  const [childDonorCount, setChildDonorCount] = useState<number | undefined>(undefined);
  const [childDonationTotal, setChildDonationTotal] = useState<number | undefined>(undefined);

  const handleAttendeeDataReady = useCallback((count: number) => {
    setChildAttendeeCount(count);
  }, []);

  const handleDonorDataReady = useCallback((count: number, total: number) => {
    setChildDonorCount(count);
    setChildDonationTotal(total);
  }, []);

  const handlePaymentSuccess = (): void => {
    refetchRegistrations();
    setRefetchSignal((s) => s + 1);
  };

  // Use child-reported counts (from Stripe) when available, fall back to hook data
  const liveAttendeeCount = childAttendeeCount ?? event.attendeeCount ?? attendees.length;
  const liveDonorCount = childDonorCount ?? donors.length;
  const liveTotalDonations = childDonationTotal ?? event.totalDonations ?? donors.reduce((sum, d) => sum + d.amount, 0);
  const hasLiveData = liveAttendeeCount > 0 || liveDonorCount > 0 || hasLiveAttendees || hasLiveDonors;

  const liveEvent: EventData = {
    ...event,
    attendees,
    donors,
    attendeeCount: liveAttendeeCount,
    totalDonations: liveTotalDonations,
  };

  // Resolve stat tokens with live data (tokens like #Attending pass through from config)
  liveEvent.stats = event.stats.map((s) => {
    const resolved = { ...s, value: resolveStatToken(s.value, liveEvent) };
    // Also override by label — catches pre-resolved raw values
    if (hasLiveData) {
      const label = s.label.toLowerCase();
      if (label.includes("attendee") || label.includes("registered")) {
        resolved.value = liveAttendeeCount;
      } else if (label.includes("donation")) {
        resolved.value = `$${liveTotalDonations.toLocaleString()}`;
      }
    }
    return resolved;
  });

  const countOverrides: TabCountOverrides = { attendeeCount: liveAttendeeCount, donorCount: liveDonorCount, cartItemCount };

  const router = useRouter();
  const params = useParams<{ tenant: string }>();

  const handleRegisterClick = (): void => {
    setActiveTab("tickets");
    scrollToTabs();
  };

  const isVirtualOrHybrid = event.eventType === "virtual" || event.eventType === "hybrid";
  const handleEnterEvent = event.spaceSlug && isVirtualOrHybrid
    ? (): void => {
        router.push(`/${params.tenant}/${event.spaceSlug}/stream`);
      }
    : undefined;

  // Gallery config — set by applyConfigToEvent from configJson.gallery
  const galleryConfig = event.gallery ?? null;
  const hasGallery = !!galleryConfig && !!galleryConfig.galleryId && !!event.spaceId;

  return (
    <div
      className={styles.eventPage}
      style={{
        "--event-primary": event.theme.primary,
        "--event-secondary": event.theme.secondary,
        "--event-accent": event.theme.accent,
      } as React.CSSProperties}
    >
      <EventHero event={liveEvent} onRegisterClick={handleRegisterClick} onEnterEvent={handleEnterEvent} />

      {/* Gallery — after hero section */}
      {hasGallery && galleryConfig.relativeTo === "hero" && (
        <EventGallery galleryConfig={galleryConfig} spaceId={event.spaceId!} />
      )}

      {/* Tab Navigation */}
      <nav ref={tabNavRef} className={styles.tabNav}>
        <div className={styles.tabNav__inner}>
          <div className={styles.tabNav__scroll}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`${styles.tabNav__button} ${activeTab === tab.id ? styles["tabNav__button--active"] : ""}`}
                onClick={() => { setActiveTab(tab.id); scrollToTabs(); }}
              >
                {tab.icon}
                <span className={styles.tabNav__label}>{tab.label}</span>
                {tab.count && !(tab.hideIfZero && tab.count(liveEvent, countOverrides) === 0) && (
                  <span className={styles.tabNav__count}>
                    ({tab.count(liveEvent, countOverrides)})
                  </span>
                )}
              </button>
            ))}
          </div>
          {isFacilitator && (
            <select
              className={styles.tabNav__viewMode}
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as AttendeeViewMode)}
              aria-label="Preview Mode"
            >
              {(Object.keys(VIEW_MODE_LABELS) as AttendeeViewMode[]).map((mode) => (
                <option key={mode} value={mode}>{VIEW_MODE_LABELS[mode]}</option>
              ))}
            </select>
          )}
        </div>
      </nav>

      {/* Tab Content — Attendees & Donors always mounted (data fetches run immediately) */}
      <div className={styles.tabContent}>
        {activeTab === "overview" && <EventOverview event={liveEvent} onViewTickets={() => { setActiveTab("tickets"); scrollToTabs(); }} />}
        {activeTab === "schedule" && <EventSchedule event={liveEvent} />}
        {activeTab === "tickets" && <EventTickets event={liveEvent} onPaymentSuccess={handlePaymentSuccess} />}
        {activeTab === "shop" && hasShop && (
          <EventShop
            spaceId={liveEvent.spaceId!}
            shopCampaignIds={liveEvent.shopCampaignIds ?? []}
            shopSubtitle={liveEvent.shopSubtitle}
            tenantId={liveEvent.tenantId}
            campaigns={liveEvent.shopCampaigns}
            products={liveEvent.shopProducts}
          />
        )}

        {/* Always mounted — hidden when not active, so Stripe fetches run on page load */}
        <div style={{ display: activeTab === "attendees" ? undefined : "none" }}>
          <EventAttendees
            event={liveEvent}
            onRegisterClick={handleRegisterClick}
            accessLevel={liveEvent.tabAccess.attendees}
            hasCodeAccess={hasAccess}
            onVerifyCode={verifyCode}
            refetchSignal={refetchSignal}
            viewMode={viewMode}
            onDataReady={handleAttendeeDataReady}
          />
        </div>
        <div style={{ display: activeTab === "donors" ? undefined : "none" }}>
          <EventDonors
            event={liveEvent}
            accessLevel={liveEvent.tabAccess.donors}
            hasCodeAccess={hasAccess}
            onVerifyCode={verifyCode}
            showAmounts={liveEvent.showDonorAmounts}
            onPaymentSuccess={handlePaymentSuccess}
            onDataReady={handleDonorDataReady}
          />
        </div>
      </div>

      {/* Gallery — after content tabs */}
      {hasGallery && galleryConfig.relativeTo === "content" && (
        <EventGallery galleryConfig={galleryConfig} spaceId={event.spaceId!} />
      )}

      {/* Footer */}
      <EventFooter event={liveEvent} onRegisterClick={handleRegisterClick} />
    </div>
  );
};

export default EventLandingPage;
