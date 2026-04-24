"use client";

import styles from "./CommunityMeetupBanner.module.scss";

interface CommunityMeetupBannerProps {
  title?: string;
  description?: string;
  time?: string;
  onJoin?: () => void;
}

const CommunityMeetupBanner = ({
  title = "Virtual Welcome Session",
  description = "Get to know everyone before the event",
  time = "Today at 7:00 PM EST",
  onJoin,
}: CommunityMeetupBannerProps): React.ReactElement => {
  return (
    <div className={styles.banner}>
      <div className={styles.banner__left}>
        <div className={styles.banner__icon}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className={styles.banner__title}>Next Meetup</h3>
          <p className={styles.banner__desc}>{title}</p>
        </div>
      </div>
      <div className={styles.banner__right}>
        <span className={styles.banner__time}>{time}</span>
        <button type="button" className={styles.banner__btn} onClick={onJoin}>
          Join Meetup
        </button>
      </div>
    </div>
  );
};

export default CommunityMeetupBanner;
