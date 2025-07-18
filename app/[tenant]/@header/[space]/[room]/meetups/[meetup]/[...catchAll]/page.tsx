"use client";
import React from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import TenantName from "app/[tenant]/@header/partials/TenantName";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faRecordVinyl } from "@fortawesome/pro-regular-svg-icons";
import useLocalStorage from "hooks/utils/useLocalStorage";
import Link from "next/link";
import UserMenu, {
  UserAvatarWithMenu,
} from "@atomic/organism/UserMenu/User.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import MeetupTimerDuration from "@atomic/ui/meetup/meetupDuration/MeetupTimerDuration.component";
import useJoinMeetup from "../../../../../../[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";
import { AVMeetup } from "@av-meetup-core/types";

interface HeaderProps {
  params: Params;
}

type TMeetupTimer = "TIMER" | "CLOCK" | "DURATION" | "NONE";
const MeetupHeader = ({ params, searchParams }: PageProps) => {
  const viewStatus = searchParams?.viewStatus || "";
  const { tenant, space, room } = params;
  const { id: userId } = useUser();
  const [meetupTimer, setMeetupTimer] = useLocalStorage<TMeetupTimer>(
    "meetupTimer",
    "DURATION",
  );
  const { meetupId, currentMeetups, userMeetupStatus, isMeetup } =
    useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const { handleJoinMeet } = useJoinMeetup();

  // Call and store the meetup
  // const getMeetup = React.useCallback(async () => {
  //   try {
  //     const meetup = await handleJoinMeet();
  //     console.log("Meetup returned from handleJoinMeet:", meetup);
  //     setJoinedMeetup(meetup);
  //   } catch (error) {
  //     console.error("Error in getMeetup:", error);
  //   }
  // }, [handleJoinMeet, setJoinedMeetup]);

  const timeStamp = React.useMemo(() => {
    return (
      currentMeetups?.currentMeetup?.session?.startedAt ||
      currentMeetups.joinedMeetup?.session?.startedAt
    );
  }, [
    currentMeetups?.currentMeetup?.session?.startedAt,
    currentMeetups.joinedMeetup?.session?.startedAt,
  ]);

  console.log("Meetup returned by join meetup:", currentMeetups.joinedMeetup);
  console.log(
    "Session started at timeStamp:",
    currentMeetups.joinedMeetup?.session?.startedAt,
  );

  React.useEffect(() => {
    if (!currentMeetup && isMeetup && meetupId) {
      currentMeetups?.getMeetupById(meetupId);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMeetup, isMeetup, meetupId]);
  const isMd = useMediaQuery("md");
  const isSM = useMediaQuery("sm");

  return (
    <header className={`${styles.header}`}>
      {!userMeetupStatus.isPreviewed && (
        <div className={styles.header__wrapper}>
          <Link href={`/${tenant}`} className={styles.header__logo}>
            <img
              src={imagePaths.tenant.logo(tenant, true)}
              alt={`${tenant}`}
              width={48}
              height={48}
            />
            <TenantName />
          </Link>
        </div>
      )}
      {userMeetupStatus.isPreviewed && !isMd && (
        <div className={styles.header__wrapper}>
          <Link href={`/${tenant}`} className={styles.header__logo}>
            <img
              src={imagePaths.tenant.logo(tenant, true)}
              alt={`${tenant}`}
              width={48}
              height={48}
            />
            <TenantName />
          </Link>
        </div>
      )}

      {/* <UserMenu /> */}
      {viewStatus !== "past" && userMeetupStatus.isPreviewed && (
        <div className={`${styles.header__middle}`}>
          <div className={`${styles.headerMiddleInfo}`}>
            <div className="flex items-center justify-center">
              <Icon
                icon={faRecordVinyl}
                size={24}
                color="primary"
                className="mr-2"
              />
              <h2
                className={`${styles.headerMiddleInfo__title} `}
                style={{
                  maxWidth: isSM
                    ? meetupTimer === "NONE"
                      ? "12.5000rem"
                      : "9.3750rem"
                    : "100%",
                }}
              >
                {currentMeetup?.title}
              </h2>
            </div>
            <MeetupTimerDuration
              timeStamp={timeStamp}
              meetupTimer={meetupTimer}
              setMeetupTimer={setMeetupTimer}
            />
          </div>
        </div>
      )}
      {!isMd && userId && <UserAvatarWithMenu />}
      {/* {!userMeetupStatus.isPreviewed && userId && <UserAvatarWithMenu />} */}

      {/* <Avatar
        size="2.1875rem"
        src={imagePaths.profile(tenant, userId, "avatar", true)}
        status={userId ? "online" : "offline"}
        isUser={!!userId}
        className="pointer"
      /> */}
    </header>
  );
};

export default MeetupHeader;
