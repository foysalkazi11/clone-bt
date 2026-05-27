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

/** Convert a hex color to HSL components */
function hexToHSL(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h, s, l };
}

function hslToHex(h: number, s: number, l: number): string {
  const hue2rgb = (p: number, q: number, t: number): number => {
    const tt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  if (s === 0) {
    const v = Math.round(l * 255);
    return `#${[v, v, v].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const r = Math.round(hue2rgb(p, q, h + 1 / 3) * 255);
  const g = Math.round(hue2rgb(p, q, h) * 255);
  const b = Math.round(hue2rgb(p, q, h - 1 / 3) * 255);
  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

/** Derive bar color — brighter, more saturated mid-tone */
function barColor(hex: string): string {
  const { h, s } = hexToHSL(hex);
  return hslToHex(h, Math.min(s * 1.1, 0.9), 0.4);
}

/** Derive text color — dark, desaturated for readability */
function textColor(hex: string): string {
  const { h, s } = hexToHSL(hex);
  return hslToHex(h, Math.min(s * 0.8, 0.7), 0.2);
}

const EventOverview = ({ event, onViewTickets }: EventOverviewProps): React.ReactElement => {
  const totalRegistered = event.attendeeCount ?? event.attendees.length;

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
          if (info.color) {
            const bar = barColor(info.color);
            const text = textColor(info.color);
            return (
              <div
                key={i}
                className="p-6 rounded-lg"
                style={{ backgroundColor: info.color, borderLeft: `4px solid ${bar}` }}
              >
                <h3 className="font-bold mb-2" style={{ color: text }}>{info.title}</h3>
                <div className="text-sm mb-2 whitespace-pre-line" style={{ color: text }}>
                  {info.content}
                </div>
                {info.details && (
                  <p className="text-xs" style={{ color: text }}>{info.details}</p>
                )}
              </div>
            );
          }
          const infoStyle = INFO_STYLES[info.type ?? "info"] || INFO_STYLES.info;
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
