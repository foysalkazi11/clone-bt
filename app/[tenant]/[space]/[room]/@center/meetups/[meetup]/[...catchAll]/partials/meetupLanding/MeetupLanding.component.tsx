"use client";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./MeetupLanding.module.scss";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendarDays,
  faMagnifyingGlass,
  faUsers,
} from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useJoinMeetup from "../hooks/useJoinMeetup";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import Picked from "@atomic/organism/peek/Peek.component";
import PeekProvider from "@av-meetup-react/contexts/peek/peek.provider";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";
import notification from "library/notification";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMediaPermissionBanner } from "hooks/interface/meet/useMediaPermissionBanner";
import { AVMeetupType, DurationUnit } from "@av-meetup-core/enums";
import { AVMeetupSession } from "@av-meetup-core/types";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { GET_MEETUP_TODAY_ACCESS_STATUS } from "@graphql/meetup.graphql";
import { useQuery } from "@apollo/client";
import { SpaceCurrentStatus } from "@type/graphql";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import MeetupLandingSkeleton from "./partials/MeetupLandingSkeleton.component";
import SignInModal from "./partials/SingInModal.component";
import AccessDeniedModal from "./partials/AccessDeniedModal.component";
import PrivateSpaceAccessRequest from "./partials/PrivateSpaceAccessRequest.component";
import PublicSpaceJoinRequest from "./partials/PublicSpaceJoinRequest.component";

const MeetupLanding = () => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { meetupId, currentMeetups } = useMeetupContext();
  const { id, image, email, name } = useUser();
  const router = useRouter();
  const { tenant } = useParams();
  const pathname = usePathname();
  const isTablet = useMediaQuery("lg");
  const [activeTab, setActiveTab] = useState("Mirror");
  const space = useSpace();
  const room = useRoom();
  const spaceName = space?.space?.name;
  const roomName = room?.name;

  const { data: meetupAccessStatusData, loading: meetupAccessStatusLoading } =
    useQuery(GET_MEETUP_TODAY_ACCESS_STATUS, {
      variables: {
        meetId: meetupId,
      },
      skip: !meetupId,
    });

  const { currentMeetup: meetup } = currentMeetups;
  const { handleJoinMeet, loading } = useJoinMeetup();
  const { slug: tenantId } = useTenant();
  const { checkAndRequestPermissions } = useMediaPermissionBanner();
  const changeMeetupPermalinkTitle = useChangeMeetupPermalinkTitle();

  useEffect(() => {
    checkAndRequestPermissions();
  }, [checkAndRequestPermissions]);

  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(
      new Date(Number(meetup?.session?.startedAt) || Number(meetup?.startTime)),
    );

  const meetEvent = React.useMemo(
    () =>
      formatEventTime(
        meetup?.startTime?.toString() as string,
        meetup?.endTime?.toString() as string,
        meetup?.duration as number,
        meetup?.durationUnit || DurationUnit.Minutes,
      ),
    [
      meetup?.startTime,
      meetup?.endTime,
      meetup?.duration,
      meetup?.durationUnit,
    ],
  );

  const meetupStatus = React.useCallback(
    (meetingType: AVMeetupType, session: AVMeetupSession) => {
      let sessionStatus: string | JSX.Element = formattedDate;
      if (meetingType === AVMeetupType.ScheduledMeeting) {
        sessionStatus = `${formattedDate} , ${meetEvent?.duration}`;
      } else {
        sessionStatus = `${formattedDate} ,  ${"Now Today"}`;
      }
      return sessionStatus;
    },
    [, formattedDate, meetEvent],
  );

  const handleJoinMeetup = async () => {
    if (id) {
      try {
        await handleJoinMeet();
      } catch (error) {
        console.log(error);
      }
    } else {
      notification("error", "Please sign in to join meetup");
      router.push(
        `/${tenant}/signup?redirectUrl=${encodeURIComponent(pathname)}`,
      );
    }
  };

  const tabs = ["Mirror", "Participants"];
  const meetupAccessStatus = useMemo(
    () => meetupAccessStatusData?.getMeetAccessStatus,
    [meetupAccessStatusData],
  );

  if (!id) {
    return <SignInModal />;
  }

  if (
    meetupAccessStatus === SpaceCurrentStatus.NotInSpacePrivate ||
    meetupAccessStatus === SpaceCurrentStatus.NotInRoomPrivate
  ) {
    return <PrivateSpaceAccessRequest />;
  }

  if (meetupAccessStatus === SpaceCurrentStatus.NotInSpacePublic) {
    return <PublicSpaceJoinRequest />;
  }
  if (meetupAccessStatus === SpaceCurrentStatus.AccessDenied) {
    return <AccessDeniedModal />;
  }
  if (meetupAccessStatusLoading) {
    return <MeetupLandingSkeleton />;
  }

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-1" />
        {meetupStatus(
          meetup?.type as AVMeetupType,
          meetup?.session as AVMeetupSession,
        )}
      </span>

      <h1 className={styles.meetupLandingContainer__title}>
        {meetup?.type === AVMeetupType.Permalink
          ? changeMeetupPermalinkTitle(meetup?.title)
          : meetup?.title || ""}
      </h1>

      {meetup?.description && (
        <p className={styles.meetupLandingContainer__description}>
          {meetup?.description}
        </p>
      )}

      <div className={styles.meetupLandingContainer__userProfile}>
        {image && (
          <img
            src={image}
            alt={`${name}'s profile`}
            className={styles.meetupLandingContainer__userProfile__avatar}
          />
        )}
        <div className={styles.meetupLandingContainer__userProfile__info}>
          <div className={styles.meetupLandingContainer__userProfile__name}>
            {name}
          </div>
          <div className={styles.meetupLandingContainer__userProfile__email}>
            {email}
          </div>
        </div>
      </div>

      {meetup?.session?.startedAt && (
        <div
          className={styles.meetupLandingContainer__meetingCountDownContainer}
        >
          <span>{duration}</span>
        </div>
      )}

      <div className={styles.meetupLandingContainer__joinBtn}>
        <MeetupButton
          butText="Enter Meetup"
          onClick={handleJoinMeetup}
          variant={"primaryContain"}
          loading={loading}
        />
      </div>

      {isTablet ? (
        <div className={styles.meetupLandingContainer__contentContainer}>
          <TabMenu
            menus={tabs}
            value={activeTab}
            setTabValue={setActiveTab}
            variant="outlined"
            size="normal"
            fluid
            className={styles.mobileTabs}
          >
            <div className={styles.tabContent}>
              <TabContent id="Mirror" value={activeTab}>
                <div
                  className={styles.meetupLandingContainer__previewContainer}
                >
                  <h2 className={styles.meetupLandingContainer__previewTitle}>
                    <IconButton
                      icon={faMagnifyingGlass}
                      variant="secondaryLight"
                    />
                    Mirror
                  </h2>
                  <PreviewProvider>
                    <Mirror showJoinButton={false} />
                  </PreviewProvider>
                </div>
              </TabContent>
              <TabContent id="Participants" value={activeTab}>
                {meetupId && (
                  <div
                    className={
                      styles.meetupLandingContainer__participantsContainer
                    }
                  >
                    <h2
                      className={
                        styles.meetupLandingContainer__participantsTitle
                      }
                    >
                      <IconButton icon={faUsers} variant="secondaryLight" />
                      Participants
                    </h2>
                    <PeekProvider tenantId={tenantId}>
                      <Picked
                        meetupId={meetupId}
                        peekViewWithContainer={false}
                      />
                    </PeekProvider>
                  </div>
                )}
              </TabContent>
            </div>
          </TabMenu>
        </div>
      ) : (
        <div className={styles.meetupLandingContainer__contentContainer}>
          <div className={styles.meetupLandingContainer__previewContainer}>
            <h2 className={styles.meetupLandingContainer__previewTitle}>
              <IconButton icon={faMagnifyingGlass} variant="secondaryLight" />
              Mirror
            </h2>
            <PreviewProvider>
              <Mirror showJoinButton={false} />
            </PreviewProvider>
          </div>

          {meetupId && (
            <div
              className={styles.meetupLandingContainer__participantsContainer}
            >
              <h2 className={styles.meetupLandingContainer__participantsTitle}>
                <IconButton icon={faUsers} variant="secondaryLight" />
                Participants
              </h2>
              <PeekProvider tenantId={tenantId}>
                <Picked meetupId={meetupId} peekViewWithContainer={false} />
              </PeekProvider>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MeetupLanding;
