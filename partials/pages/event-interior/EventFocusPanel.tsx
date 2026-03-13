"use client";

import styles from "./EventFocusPanel.module.scss";

// Mock data — will be replaced with real queries later
const MOCK_MEETUPS = [
  {
    id: "1",
    title: "Virtual Welcome Session",
    description: "Get to know everyone before the event",
    date: "Today, 7:00 PM EST",
    duration: "1 hour",
    registered: 34,
    type: "Webinar",
    typeColor: "green",
    active: true,
  },
  {
    id: "2",
    title: "Family Trivia Night",
    description: "Test your family knowledge",
    date: "June 28, 8:00 PM EST",
    registered: 23,
    type: "Meeting",
    typeColor: "blue",
    active: false,
  },
  {
    id: "3",
    title: "Grand Opening Ceremony",
    description: "Official kickoff at the venue",
    date: "July 12, 10:00 AM PST",
    location: "Lake Tahoe Community Center",
    type: "Broadcast",
    typeColor: "purple",
    active: false,
  },
];

const MOCK_ACTIVITY = [
  { initials: "AM", name: "Aunt Maria", action: "Posted in Main Hall", time: "5m ago", color: "#2dd4bf" },
  { initials: "BT", name: "Brother Tom", action: "Joined Trivia Night", time: "12m ago", color: "#fb923c" },
  { initials: "NL", name: "Niece Lucy", action: "Uploaded photo", time: "1h ago", color: "#818cf8" },
];

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  green: { bg: "#dcfce7", text: "#15803d" },
  blue: { bg: "#dbeafe", text: "#1d4ed8" },
  purple: { bg: "#f3e8ff", text: "#7c3aed" },
};

const EventFocusPanel = (): React.ReactElement => {
  return (
    <div className={styles.focus}>
      {/* Upcoming Meetups */}
      <h3 className={styles.focus__sectionTitle}>Upcoming Meetups</h3>

      <div className={styles.focus__meetups}>
        {MOCK_MEETUPS.map((meetup) => {
          const colors = TYPE_COLORS[meetup.typeColor] || TYPE_COLORS.blue;
          return (
            <div
              key={meetup.id}
              className={`${styles.focus__card} ${!meetup.active ? styles["focus__card--dim"] : ""}`}
            >
              <div className={styles.focus__cardHeader}>
                <div className={styles.focus__cardInfo}>
                  <h4 className={styles.focus__cardTitle}>{meetup.title}</h4>
                  <p className={styles.focus__cardDesc}>{meetup.description}</p>
                </div>
                <span
                  className={styles.focus__cardBadge}
                  style={{ background: colors.bg, color: colors.text }}
                >
                  {meetup.type}
                </span>
              </div>

              <div className={styles.focus__cardMeta}>
                <div className={styles.focus__cardMetaItem}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{meetup.date}</span>
                </div>
                {meetup.duration && (
                  <div className={styles.focus__cardMetaItem}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{meetup.duration}</span>
                  </div>
                )}
                {meetup.registered && (
                  <div className={styles.focus__cardMetaItem}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>{meetup.registered} registered</span>
                  </div>
                )}
                {meetup.location && (
                  <div className={styles.focus__cardMetaItem}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{meetup.location}</span>
                  </div>
                )}
              </div>

              {meetup.active ? (
                <button type="button" className={styles.focus__cardBtnPrimary}>
                  Join Meetup
                </button>
              ) : meetup.registered ? (
                <button type="button" className={styles.focus__cardBtnOutline}>
                  Register
                </button>
              ) : (
                <p className={styles.focus__cardNote}>Available to VIP ticket holders</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className={styles.focus__activityHeader}>
        <h3 className={styles.focus__sectionTitle}>Recent Activity</h3>
        <button type="button" className={styles.focus__viewAll}>View all</button>
      </div>

      <div className={styles.focus__activity}>
        {MOCK_ACTIVITY.map((item) => (
          <div key={item.name} className={styles.focus__activityItem}>
            <div
              className={styles.focus__activityAvatar}
              style={{ background: item.color }}
            >
              {item.initials}
            </div>
            <div className={styles.focus__activityInfo}>
              <span className={styles.focus__activityName}>{item.name}</span>
              <span className={styles.focus__activityAction}>
                {item.action} &middot; {item.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventFocusPanel;
