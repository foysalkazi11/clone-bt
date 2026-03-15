"use client";

import type { EventData } from "data/events/types";
import styles from "./EventOverview.module.scss";

interface EventOverviewProps {
  event: EventData;
  onViewTickets: () => void;
}

const DAY_THEMES: Record<string, { border: string; bg: string; tag: string; label: string }> = {
  purple: { border: "border-purple-200", bg: "from-purple-50 to-pink-50", tag: "bg-purple-100 text-purple-700", label: "text-purple-600" },
  green: { border: "border-green-200", bg: "from-green-50 to-emerald-50", tag: "bg-green-100 text-green-700", label: "text-green-600" },
  amber: { border: "border-amber-200", bg: "from-amber-50 to-yellow-50", tag: "bg-amber-100 text-amber-700", label: "text-amber-600" },
};

const INFO_STYLES: Record<string, { border: string; bg: string; title: string; text: string; detail: string }> = {
  info: { border: "border-blue-500", bg: "bg-blue-50", title: "text-blue-900", text: "text-blue-800", detail: "text-blue-700" },
  success: { border: "border-green-500", bg: "bg-green-50", title: "text-green-900", text: "text-green-800", detail: "text-green-700" },
  warning: { border: "border-yellow-500", bg: "bg-yellow-50", title: "text-yellow-900", text: "text-yellow-800", detail: "text-yellow-700" },
};

const EventOverview = ({ event, onViewTickets }: EventOverviewProps): React.ReactElement => {
  const totalRegistered = event.attendees.length;

  return (
    <div className={styles.overview}>
      {/* Event at a Glance + Ticket Sidebar */}
      <div className={styles.overview__topGrid}>
        {/* At a Glance */}
        <div className={styles.overview__glanceCard}>
          <h2 className={styles.overview__heading}>Event at a Glance</h2>
          <div className={styles.overview__glanceGrid}>
            <div>
              <div className={styles.overview__label}>Duration</div>
              <div className={styles.overview__value}>{event.schedule.length} Days</div>
              <div className={styles.overview__sublabel}>
                {new Date(event.dates.start).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                {" - "}
                {new Date(event.dates.end).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </div>
            </div>
            <div>
              <div className={styles.overview__label}>Locations</div>
              <div className="text-sm text-gray-700 space-y-1">
                {event.locations.map((loc, i) => (
                  <div key={i}>📍 {loc.name.split(",")[0]}</div>
                ))}
              </div>
            </div>
            <div>
              <div className={styles.overview__label}>Total Registered</div>
              <div className="text-lg font-bold text-green-600">{totalRegistered} Attendees</div>
            </div>
            {event.whatsIncluded && event.whatsIncluded.length > 0 && (
              <div>
                <div className={styles.overview__label}>What&apos;s Included</div>
                <div className="text-sm text-gray-700 space-y-1">
                  {event.whatsIncluded.map((item, i) => (
                    <div key={i}>✓ {item}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Ticket Pricing Sidebar */}
        <div className={styles.overview__ticketCard}>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Ticket Pricing</h3>
          <div className="space-y-3">
            {event.ticketTiers.map((tier) => (
              <div key={tier.id} className={styles.overview__tierRow}>
                <div>
                  <div className="font-semibold text-gray-900">{tier.name}</div>
                  <div className="text-xs text-gray-600">{tier.description}</div>
                </div>
                <div className="text-2xl font-bold text-gray-900">${tier.price}</div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className={styles.overview__ticketBtn}
            onClick={onViewTickets}
          >
            View Ticket Details
          </button>
        </div>
      </div>

      {/* 3-Day Overview Cards */}
      <div className={styles.overview__daysSection}>
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Your Weekend at a Glance
        </h2>
        <div className={styles.overview__daysGrid}>
          {event.schedule.map((day) => {
            const theme = DAY_THEMES[day.color] || DAY_THEMES.amber;
            return (
              <div
                key={day.day}
                className={`border-2 ${theme.border} rounded-xl p-6 bg-gradient-to-br ${theme.bg}`}
              >
                <div className="text-4xl mb-3">{day.emoji}</div>
                <div className={`text-sm font-semibold ${theme.label} mb-1`}>
                  {day.date.split(",")[0].toUpperCase()}, {day.date.split(",").slice(1).join(",")}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{day.title}</h3>
                <div className="text-sm text-gray-700 mb-3">
                  {day.activities[0]?.timeRange}
                </div>
                <div
                  className="text-sm text-gray-600 mb-3"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {day.activities[0]?.description}
                </div>
                <div className="flex flex-wrap gap-1">
                  {day.activities[0]?.features?.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className={`px-2 py-1 ${theme.tag} text-xs rounded-full`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Important Info */}
      <div className={styles.overview__infoGrid}>
        {event.importantInfo.map((info, i) => {
          const infoStyle = INFO_STYLES[info.type] || INFO_STYLES.info;
          return (
            <div
              key={i}
              className={`${infoStyle.bg} border-l-4 ${infoStyle.border} p-6 rounded-lg`}
            >
              <h3 className={`font-bold ${infoStyle.title} mb-2`}>{info.title}</h3>
              <div className={`${infoStyle.text} text-sm mb-2 whitespace-pre-line`}>
                {info.content}
              </div>
              {info.details && (
                <p className={`${infoStyle.detail} text-xs`}>{info.details}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventOverview;
