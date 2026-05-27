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
            {event.logo ? (
              <img src={event.logo} alt={event.name} className={styles.footer__logo} />
            ) : (
              <div className={styles.footer__icon}>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </div>
            )}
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
              <svg className={styles.footer__poweredLogo} viewBox="0 0 171 149" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M82.8 32.5C82.8 32.5 69.4 58.9 47.6 76.5C18.8 99.7 0 103 0 103L52.2 101.3C52.2 101.3 72.9 71.1 82.8 32.5Z" fill="#FD5108"/>
                <path d="M88.1 31.8C88.1 31.8 101.6 58.1 123.4 75.7C152.2 98.8999 171 102.2 171 102.2L118.8 100.6C118.8 100.6 98.1 70.4 88.1 31.8Z" fill="#FD5108"/>
                <path d="M85.8 32.6001L67.9 101H102L85.8 32.6001Z" fill="#FD5108"/>
                <path d="M90.3 21.3999C90.2901 22.2757 90.022 23.1291 89.5293 23.8532C89.0365 24.5773 88.341 25.1399 87.53 25.4705C86.7189 25.8011 85.8283 25.885 84.9698 25.7117C84.1113 25.5384 83.323 25.1156 82.7037 24.4963C82.0844 23.8769 81.6616 23.0887 81.4883 22.2301C81.315 21.3716 81.3989 20.481 81.7295 19.67C82.0601 18.8589 82.6227 18.1634 83.3468 17.6707C84.0709 17.1779 84.9242 16.9098 85.8 16.8999C86.3917 16.8974 86.9779 17.0121 87.525 17.2373C88.0721 17.4626 88.5693 17.794 88.9876 18.2123C89.406 18.6307 89.7374 19.1277 89.9626 19.6748C90.1879 20.2219 90.3025 20.8083 90.3 21.3999Z" fill="#CACAD9"/>
                <path d="M87.1 38.2H84.1V0H87.1V38.2Z" fill="#CACAD9"/>
                <path d="M85.3 6.59998L87.1 0H108.2L101.6 6.90002L106.7 12.2L86.3 12.7L85.3 6.59998Z" fill="#FD5109"/>
              </svg>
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
