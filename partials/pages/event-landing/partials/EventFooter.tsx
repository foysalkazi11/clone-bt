"use client";

import type { EventData } from "data/events/types";
import styles from "./EventFooter.module.scss";

interface EventFooterProps {
  event: EventData;
  onRegisterClick: () => void;
}

const EventFooter = ({ event, onRegisterClick }: EventFooterProps): React.ReactElement => {
  const contactEmail = event.contactEmail || `events@${event.id.split("-")[0]}family.com`;
  const contactPhone = event.contactPhone || "1 (888) 555-1234";

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        {/* Top section */}
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <div className={styles.footer__icon}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </div>
            <div>
              <div className={styles.footer__title}>{event.name}</div>
              <div className={styles.footer__tagline}>{event.tagline}</div>
            </div>
          </div>
          <button
            type="button"
            className={styles.footer__cta}
            onClick={onRegisterClick}
          >
            Register Now
          </button>
        </div>

        {/* Info columns */}
        <div className={styles.footer__grid}>
          <div>
            <h4 className={styles.footer__heading}>Questions?</h4>
            <div className={styles.footer__detail}>
              <span className={styles.footer__detailIcon}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              {contactEmail}
            </div>
            <div className={styles.footer__detail}>
              <span className={styles.footer__detailIcon}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              {contactPhone}
            </div>
          </div>

          <div>
            <h4 className={styles.footer__heading}>Powered By</h4>
            <div className={styles.footer__powered}>
              <span className={styles.footer__poweredLogo}>BT</span>
              BigTopa Events
            </div>
            <div className={styles.footer__detail}>
              The modern platform for gatherings that matter.
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.footer__bottom}>
          <span>&copy; {new Date().getFullYear()} {event.name}. All rights reserved.</span>
          <span>Powered by BigTopa</span>
        </div>
      </div>
    </footer>
  );
};

export default EventFooter;
