"use client";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./MeetupLanding.module.scss";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendar,
  faCalendarDays,
  faMagnifyingGlass,
  faSpinner,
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
import { formatMeetupTitle } from "utils/string/formatMeetupTitle";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { GET_MEETUP_TODAY_ACCESS_STATUS } from "@graphql/meetup.graphql";
import { useQuery } from "@apollo/client";
import Modal from "@atomic/molecules/Modal/Modal.component";
import SimpleModal from "@atomic/molecules/Modal/SimpleModal.component";
import Button from "@atomic/ui/button/default/Button.component";
import { SpaceCurrentStatus } from "@type/graphql";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import PublicJoin from "@atomic/organism/Alert/PublicJoin.component";
import { faWebcam } from "@fortawesome/pro-solid-svg-icons";
import MeetupLandingSkeleton from "./MeetupLandingSkeleton.component";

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

  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [meetupId, currentMeetups],
  // );
  const { data: meetupAccessStatusData, loading: meetupAccessStatusLoading } =
    useQuery(GET_MEETUP_TODAY_ACCESS_STATUS, {
      variables: {
        meetId: meetupId,
      },
      skip: !meetupId,
    });
  console.log({ meetupAccessStatusData });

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
        meetup?.durationUnit || DurationUnit.Minutes, // Default to "Minutes"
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
      // if (currentMeetup?.meetingAccess?.level === MeetingAccessLevel.Private) {
      try {
        await handleJoinMeet();
      } catch (error) {
        console.log(error);
      }
    } else {
      notification("error", "Please sing in to join meetup");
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
    return (
      <RequestAccess
        show={true}
        name={spaceName}
        type="private space"
        onSubmit={() => {}}
        hideModal={() => {
          router.push(`/${tenant}`);
        }}
        message={`You need to be a member of ${spaceName} private space to enter this meeting. You can choose “Request Access`}
      />
    );
  }

  if (meetupAccessStatus === SpaceCurrentStatus.NotInSpacePublic) {
    return (
      <PublicJoin
        title="Join Space"
        name={spaceName}
        type="public space"
        show={true}
        onSubmit={() => {}}
        hideModal={() => {
          router.push(`/${tenant}`);
        }}
        message={`You need to be a member of ${spaceName} public space to enter this meeting. Choose Join now to enter.`}
      />
    );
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
        )}{" "}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {meetup?.type === AVMeetupType.Permalink
          ? changeMeetupPermalinkTitle(meetup?.title)
          : meetup?.title || ""}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {meetup?.description}
      </p>
      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg flex-wrap">
        {image && (
          <img
            src={image}
            alt={`${name}'s profile`}
            width={32}
            height={32}
            className="object-cover rounded-full border-2 border-white shadow-sm flex-shrink-0"
          />
        )}
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <span className="text-sm font-medium text-gray-700">{name}</span>
          <span className="text-xs text-gray-500">•</span>
          <span className="text-xs text-gray-500 truncate">{email}</span>
        </div>
      </div>
      {meetup?.session?.startedAt && (
        <div
          className={styles.meetupLandingContainer__meetingCountDownContainer}
        >
          <span> {duration}</span>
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
                  <div className="flex items-center justify-center gap-1 pb-2">
                    <IconButton
                      icon={faMagnifyingGlass}
                      variant="secondaryLight"
                    />
                    <h2 className={styles.meetupLandingContainer__previewTitle}>
                      Mirror
                    </h2>
                  </div>
                  <PreviewProvider>
                    <Mirror showJoinButton={false} />
                  </PreviewProvider>
                </div>
              </TabContent>
              <TabContent id="Participants" value={activeTab}>
                {meetupId && (
                  <PeekProvider tenantId={tenantId}>
                    <Picked meetupId={meetupId} />
                  </PeekProvider>
                )}
              </TabContent>
            </div>
          </TabMenu>
        </div>
      ) : (
        <div className={styles.meetupLandingContainer__contentContainer}>
          <div className={styles.meetupLandingContainer__previewContainer}>
            <div className="flex items-center justify-center gap-1 pb-2">
              <IconButton icon={faMagnifyingGlass} variant="secondaryLight" />
              <h2 className={styles.meetupLandingContainer__previewTitle}>
                Mirror
              </h2>
            </div>
            <PreviewProvider>
              <Mirror showJoinButton={false} />
            </PreviewProvider>
          </div>
          {meetupId ? (
            <PeekProvider tenantId={tenantId}>
              <Picked meetupId={meetupId} />
            </PeekProvider>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default MeetupLanding;

const SignInModal = () => {
  const { tenant } = useParams();
  const router = useRouter();
  const pathname = usePathname();
  return (
    <SimpleModal isOpen={true} onClose={() => {}}>
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto bg-[var(--primary-light-5)]">
            <Icon
              icon={faWebcam}
              className="text-xl text-primary"
              color="primary"
            />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Join the Meetup
          </h1>
          <p className="text-gray-600 max-w-sm">
            Sign in to your account to participate in this meeting
          </p>
        </div>

        <div className="space-y-3 w-full max-w-xs">
          <Button
            variant="contained"
            butSize="lg"
            onClick={() =>
              router.push(`/${tenant}/login?redirectUrl=${pathname}`)
            }
            className="w-full"
          >
            Sign In
          </Button>
          <p className="text-xs text-gray-500">
            Don&apos;t have an account?{" "}
            <button
              className="font-medium hover:opacity-80 transition-opacity text-secondary"
              onClick={() =>
                router.push(`/${tenant}/signup?redirectUrl=${pathname}`)
              }
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </SimpleModal>
  );
};
