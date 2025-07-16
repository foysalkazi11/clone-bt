"use client";
import React from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import TenantName from "app/[tenant]/@header/partials/TenantName";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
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
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { useMeetup } from "@av-meetup-react/contexts";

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
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [currentMeetups, meetupId],
  // );
  //console.log("running Meetups", currentMeetup);
  const { service } = useMeetup();
  const isRoom = room !== "room";

  // React.useEffect(() => {
  //   const fetchMeetups = async () => {
  //     if (userMeetupStatus.isJoined || userMeetupStatus.isPreviewed) {
  //       try {
  //         const response = await service?.getMeetups({
  //           spaceId: space as string,
  //           type: [
  //             AVMeetupType.Meeting,
  //             AVMeetupType.ScheduledMeeting,
  //             AVMeetupType.Permalink,
  //           ],
  //           roomId: isRoom ? (room as string) : "",
  //           status: [AVMeetupModeStatus.Created, AVMeetupModeStatus.Started],
  //         });

  //         // Add null check for response
  //         if (response?.items) {
  //           currentMeetups.setMeetups((prev) => ({
  //             ...prev,
  //             meetups: response.items,
  //             loading: false,
  //             total: response.totalMeetup ?? 0, // fallback to 0 if undefined
  //           }));
  //         } else {
  //           // Optional: handle empty response fallback
  //           currentMeetups.setMeetups((prev) => ({
  //             ...prev,
  //             meetups: [],
  //             loading: false,
  //             total: 0,
  //           }));
  //         }
  //       } catch (error) {
  //         console.error("Failed to fetch meetups:", error);
  //         currentMeetups.setMeetups((prev) => ({
  //           ...prev,
  //           meetups: [],
  //           loading: false,
  //           total: 0,
  //         }));
  //       }
  //     }
  //   };

  //   fetchMeetups();
  // }, [
  //   userMeetupStatus.isJoined,
  //   userMeetupStatus.isPreviewed,
  //   room,
  //   space,
  //   service,
  //   isRoom,
  //   currentMeetups,
  // ]);

  const meetup = React.useMemo(() => {
    return currentMeetups?.meetups?.find((m) => m.id === meetupId) ?? null;
  }, [currentMeetups?.meetups, meetupId]);

  const timeStamp = React.useMemo(
    // () => currentMeetup?.session?.startedAt || new Date(),
    () => currentMeetup?.session?.startedAt || meetup?.session?.startedAt,
    [currentMeetup?.session?.startedAt, meetup?.session?.startedAt],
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
