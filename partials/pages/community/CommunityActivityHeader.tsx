"use client";

import { useSpace } from "context/Space.context";
import { useUser } from "context/Auth.context";
import { RoleType } from "@type/graphql";
import styles from "./CommunityActivityHeader.module.scss";

const ROLE_LABELS: Partial<Record<RoleType, string>> = {
  [RoleType.Owner]: "Owner",
  [RoleType.Admin]: "Admin",
  [RoleType.Moderator]: "Moderator",
  [RoleType.Facilitator]: "Facilitator",
  [RoleType.Organizer]: "Organizer",
  [RoleType.Member]: "Member",
  [RoleType.Participant]: "Participant",
  [RoleType.Guest]: "Guest",
  [RoleType.GuestUser]: "Guest",
};

const CommunityActivityHeader = (): React.ReactElement => {
  const { space } = useSpace();
  const user = useUser();

  const overlayEnabled = space.bannerOverlayEnabled ?? true;
  const overlayOpacity = (space.bannerOverlayOpacity ?? 40) / 100;
  const overlayDirection = space.bannerOverlayDirection ?? "bottom";
  const titleVisible = space.bannerTitleVisible ?? true;

  const roleLabel = ROLE_LABELS[user.role as RoleType] ?? "Member";

  const overlayStyle = overlayEnabled
    ? {
        background:
          overlayDirection === "bottom"
            ? `linear-gradient(to bottom, transparent 0%, rgba(0,0,0,${overlayOpacity}) 100%)`
            : `linear-gradient(to top, transparent 0%, rgba(0,0,0,${overlayOpacity}) 100%)`,
      }
    : { display: "none" as const };

  return (
    <div className={styles.header}>
      {space.banner && (
        <div
          className={styles.header__blur}
          style={{ backgroundImage: `url(${space.banner})` }}
        />
      )}
      <div className={styles.header__imageWrap}>
        {space.banner && (
          <img
            src={space.banner}
            alt=""
            className={styles.header__image}
            aria-hidden="true"
          />
        )}
        <div className={styles.header__overlay} style={overlayStyle} />
        <div className={styles.header__inner}>
          <div className={styles.header__badge}>
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {roleLabel}
          </div>
          {titleVisible && (
            <h1 className={styles.header__title}>
              Welcome to {space.name}!
            </h1>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityActivityHeader;
