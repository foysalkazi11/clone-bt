"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { EventData, TabId } from "data/events/types";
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
import { useEventAccess } from "./partials/useEventAccess";
import styles from "./index.module.scss";

interface EventLandingPageProps {
  event: EventData;
}

const TABS: { id: TabId; label: string; icon: React.ReactNode; count?: (e: EventData) => number }[] = [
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
    count: (e) => e.attendeeCount ?? e.attendees.length,
  },
  {
    id: "donors",
    label: "Donors",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    count: (e) => e.donors.length,
  },
  {
    id: "shop",
    label: "Swag Shop",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
];

const EventLandingPage = ({ event: baseEvent }: EventLandingPageProps): React.ReactElement => {
  const event = useEventConfig(baseEvent);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const { hasAccess, verifyCode } = useEventAccess(event.id, event.accessCode);
  const { attendees, donors, hasLiveAttendees, hasLiveDonors, refetch: refetchRegistrations } = useEventRegistrations(
    event.id,
    event.attendees,
    event.donors,
  );
  const [refetchSignal, setRefetchSignal] = useState(0);

  const handlePaymentSuccess = (): void => {
    refetchRegistrations();
    setRefetchSignal((s) => s + 1);
  };

  // Compute live counts — prefer backend aggregate, then GQL query count
  const hasLiveData = hasLiveAttendees || hasLiveDonors || event.attendeeCount != null || event.totalDonations != null;
  const liveAttendeeCount = event.attendeeCount ?? (hasLiveAttendees ? attendees.length : 0);
  const liveTotalDonations = event.totalDonations ?? (hasLiveDonors ? donors.reduce((sum, d) => sum + d.amount, 0) : 0);
  const liveEvent: EventData = {
    ...event,
    attendees,
    donors,
    attendeeCount: liveAttendeeCount,
    totalDonations: liveTotalDonations,
  };
  // Re-resolve stat tokens with live data; only override labels when live data exists
  liveEvent.stats = event.stats.map((s) => {
    const resolved = { ...s, value: resolveStatToken(s.value, liveEvent) };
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

  const router = useRouter();
  const params = useParams<{ tenant: string }>();

  const handleRegisterClick = (): void => {
    setActiveTab("tickets");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isVirtualOrHybrid = event.eventType === "virtual" || event.eventType === "hybrid";
  const handleEnterEvent = event.spaceSlug && isVirtualOrHybrid
    ? (): void => {
        router.push(`/${params.tenant}/${event.spaceSlug}/stream`);
      }
    : undefined;

  const renderTabContent = (): React.ReactElement => {
    switch (activeTab) {
      case "overview":
        return <EventOverview event={liveEvent} onViewTickets={() => setActiveTab("tickets")} />;
      case "schedule":
        return <EventSchedule event={liveEvent} />;
      case "tickets":
        return <EventTickets event={liveEvent} onPaymentSuccess={handlePaymentSuccess} />;
      case "attendees":
        return (
          <EventAttendees
            event={liveEvent}
            onRegisterClick={handleRegisterClick}
            accessLevel={liveEvent.tabAccess.attendees}
            hasCodeAccess={hasAccess}
            onVerifyCode={verifyCode}
            refetchSignal={refetchSignal}
          />
        );
      case "donors":
        return (
          <EventDonors
            event={liveEvent}
            accessLevel={liveEvent.tabAccess.donors}
            hasCodeAccess={hasAccess}
            onVerifyCode={verifyCode}
            showAmounts={liveEvent.showDonorAmounts}
            onPaymentSuccess={handlePaymentSuccess}
          />
        );
      case "shop":
        return <EventShop event={liveEvent} />;
    }
  };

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

      {/* Tab Navigation */}
      <nav className={styles.tabNav}>
        <div className={styles.tabNav__inner}>
          <div className={styles.tabNav__scroll}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`${styles.tabNav__button} ${activeTab === tab.id ? styles["tabNav__button--active"] : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.count && (
                  <span className={styles.tabNav__count}>
                    ({tab.count(liveEvent)})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        {renderTabContent()}
      </div>

      {/* Footer */}
      <EventFooter event={liveEvent} onRegisterClick={handleRegisterClick} />
    </div>
  );
};

export default EventLandingPage;
