"use client";

import type { EventData, ScheduleActivity } from "data/events/types";
import styles from "./EventSchedule.module.scss";

interface EventScheduleProps {
  event: EventData;
}

const COLOR_MAP: Record<string, { gradient: string; bg: string; text: string; border: string; badge: string }> = {
  purple: { gradient: "from-purple-500 to-pink-500", bg: "bg-purple-50", text: "text-purple-900", border: "border-purple-200", badge: "bg-purple-500" },
  green: { gradient: "from-green-500 to-emerald-500", bg: "bg-green-50", text: "text-green-900", border: "border-green-200", badge: "bg-green-500" },
  amber: { gradient: "from-amber-500 to-orange-500", bg: "bg-amber-50", text: "text-amber-900", border: "border-amber-200", badge: "bg-amber-500" },
};

function getDirectionsHref(location: { address?: string; directionsUrl?: string }): string {
  if (location.directionsUrl) {
    const url = location.directionsUrl.trim();
    // Ensure it's an absolute URL — add https:// if missing protocol
    if (/^https?:\/\//i.test(url)) return url;
    if (url.startsWith("//")) return `https:${url}`;
    return `https://${url}`;
  }
  // Fallback: generate Google Maps link from address
  if (location.address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  }
  return "";
}

function ActivityBlock({ activity, color }: { activity: ScheduleActivity; color: string }): React.ReactElement {
  const theme = COLOR_MAP[color] || COLOR_MAP.amber;

  return (
    <div className={styles.timeline__item}>
      <div className={styles.timeline__dot} style={{ borderColor: `var(--dot-color)` }} />
      <div className={`${theme.bg} rounded-lg p-6`}>
        {/* Time & Duration */}
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className={`text-2xl font-bold ${theme.text}`}>{activity.timeRange}</div>
          <span className={`px-3 py-1 ${theme.badge} text-white text-sm font-semibold rounded-full`}>
            {activity.durationLabel}
          </span>
        </div>

        <h4 className="text-xl font-bold text-gray-900 mb-3">{activity.title}</h4>
        <p className="text-gray-700 mb-4">{activity.description}</p>

        {/* Location */}
        {activity.location && (
          <div className="bg-white rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <div>
                <div className="font-semibold text-gray-900">{activity.location.name}</div>
                <div className="text-gray-600 text-sm">{activity.location.address}</div>
                {(activity.location.directionsUrl || activity.location.address) && (
                  <button
                    type="button"
                    className="text-sm hover:underline cursor-pointer bg-transparent border-none p-0"
                    style={{ color: "var(--event-secondary)" }}
                    onClick={() => window.open(getDirectionsHref(activity.location!), "_blank", "noopener,noreferrer")}
                  >
                    Get Directions →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Sub-Schedule */}
        {activity.subSchedule && activity.subSchedule.length > 0 && (
          <div
            style={{ borderLeft: "4px solid #60a5fa", background: "#eff6ff", padding: "16px", borderRadius: "0 8px 8px 0", marginBottom: "16px" }}
          >
            <h5 className="font-bold text-blue-900 mb-2">📋 Activities Schedule:</h5>
            <div className="space-y-1 text-sm text-blue-800">
              {activity.subSchedule.map((slot, i) => (
                <div key={i}>
                  <strong>{slot.time}</strong> - {slot.title}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What to Bring */}
        {activity.whatToBring && activity.whatToBring.length > 0 && (
          <div
            style={{ borderLeft: "4px solid #facc15", background: "#fefce8", padding: "16px", borderRadius: "0 8px 8px 0", marginBottom: "16px" }}
          >
            <h5 className="font-bold text-yellow-900 mb-2">🎒 What to Bring:</h5>
            <div className="grid grid-cols-2 gap-2 text-sm text-yellow-800">
              {activity.whatToBring.map((item, i) => (
                <div key={i}>• {item}</div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {activity.features && activity.features.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {activity.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {feature}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const EventSchedule = ({ event }: EventScheduleProps): React.ReactElement => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Complete Weekend Schedule</h2>

      {event.schedule.map((day) => {
        const theme = COLOR_MAP[day.color] || COLOR_MAP.amber;
        return (
          <div
            key={day.day}
            className={styles.dayCard}
            style={{ "--dot-color": day.color === "purple" ? "#a855f7" : day.color === "green" ? "#22c55e" : "#f59e0b" } as React.CSSProperties}
          >
            {/* Day Header */}
            <div className={`flex items-center gap-4 mb-6 pb-6 border-b-2 ${theme.border}`}>
              <div className={`w-16 h-16 bg-gradient-to-br ${theme.gradient} rounded-xl flex items-center justify-center text-3xl`}>
                {day.emoji}
              </div>
              <div>
                <div className={`text-sm font-semibold ${theme.text.replace("900", "600")}`}>
                  DAY {day.day}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{day.date}</h3>
              </div>
            </div>

            {/* Activities */}
            {day.activities.map((activity, i) => (
              <ActivityBlock key={i} activity={activity} color={day.color} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default EventSchedule;
