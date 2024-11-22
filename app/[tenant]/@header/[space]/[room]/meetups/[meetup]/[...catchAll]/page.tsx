"use client";
import Link from "next/link";
import React from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import UserMenu from "@atomic/organism/UserMenu/User.component";
import Breadcrumb from "@atomic/molecules/Breadcrumb/Breadcrumb.component";
import TenantName from "app/[tenant]/@header/partials/TenantName";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";

interface HeaderProps {
  params: Params;
}
const MeetupHeader = ({ params }: HeaderProps) => {
  const { tenant } = params;
  const { id: user } = useUser();
  //const { meetupId, currentMeetups } = useMeetupContext();
  //console.log({ meetupId, currentMeetups: currentMeetups.meetups });

  return (
    <header className={`${styles.header} ${styles["header--space"]}`}>
      <div className={styles.header__wrapper}>
        {/* <Link href={`/${tenant}`} className={styles.header__logo}></Link> */}
        <div className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt={`${tenant}`}
            width={48}
            height={48}
          />
          <TenantName />
        </div>
      </div>
      {/* <UserMenu /> */}
      <Avatar
        size="3.5rem"
        src={imagePaths.profile(tenant, user, "avatar", true)}
        status={user ? "online" : "offline"}
        isUser={!!user}
        className="pointer"
      />
    </header>
  );
};

export default MeetupHeader;
