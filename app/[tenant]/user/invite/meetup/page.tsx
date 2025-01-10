"use client";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./partials/page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCalendarDays } from "@fortawesome/pro-regular-svg-icons";
import Button from "@atomic/atoms/Button/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_A_MEETUP_INFO_GLOBAL,
  UPDATE_USER_MEETING_JOIN_STATUS,
} from "@graphql/meetup.graphql";
import { useUser } from "context/Auth.context";
import notification from "library/notification";
import { useRouter } from "next/navigation";
import { MeetingJoinStatusEnum } from "@type/graphql";
import { faBadgeCheck } from "@fortawesome/pro-solid-svg-icons";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useInviteUserUtilityFunction } from "../../partials/InviteContainer.component";

const MeetupLanding = ({ searchParams, params }: PageProps) => {
  const [isMeetupJoinStatusUpdated, setIsMeetupStatusUpdated] = useState(false);
  const [meetupJoinStatus, setMeetupJoinStatus] =
    useState<MeetingJoinStatusEnum>(MeetingJoinStatusEnum.Waiting);

  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { itk: token, email = "", meetupId = "", space = "" } = searchParams;
  const tenant = params?.tenant;
  const { renderLoggedInDifferentEmail, handleDecline, btnContainer } =
    useInviteUserUtilityFunction(email, token);
  const user = useUser();
  const isUser = useMemo(() => user?.id, [user?.id]);

  const isCurrentUser = useMemo(
    () => user?.email === email,
    [email, user?.email],
  );
  const router = useRouter();
  const meetupRedirectUrl = useMemo(() => `/${tenant}/home/meetups`, [tenant]);
  const { data } = useQuery(GET_A_MEETUP_INFO_GLOBAL, {
    variables: {
      input: {
        meetId: meetupId,
        email,
        joinStatus: MeetingJoinStatusEnum.Yes,
      },
    },
    skip: !meetupId || !email,
    fetchPolicy: "cache-and-network",
  });
  const [updateScheduleMeetingStatus, { loading: updateStatusLoading }] =
    useMutation(UPDATE_USER_MEETING_JOIN_STATUS);

  const handleUpdateMeetupJoinStatus = async (
    joinStatus: MeetingJoinStatusEnum,
  ) => {
    setMeetupJoinStatus(joinStatus);
  };

  const handleUpdateScheduleMeetingStatus = async (
    meetId: string,
    joinStatus: MeetingJoinStatusEnum,
  ) => {
    if (!meetId || !joinStatus)
      return notification("error", "Not Found Meetup for update status");
    try {
      await updateScheduleMeetingStatus({
        variables: { input: { meetId, joinStatus, tenantId: tenant, email } },
      });
      setIsMeetupStatusUpdated(true);
    } catch (error) {
      notification("error", "Failed to update meeting status");
    }
  };

  // for accept space invite first need to login tenant (if not already)
  const tenantLoginWithRedirectLink = (showNotification: boolean = false) => {
    // if (showNotification)
    // if showNotification is false, this function will not show notification.
    // notification(
    //   "warning",
    //   `You first need to login in ${tenant} tenant to accept the invite.`,
    // );
    const redirectUrl = `/${tenant}/user/invite/meetup?meetupId=${meetupId}&itk=${token}&space=${space}&email=${email}`;
    const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
    router.push(
      `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
    );
  };

  useEffect(() => {
    if (data?.getAMeetInfoGlobal.scheduleMeetMembers?.[0].meetingJoinStatus) {
      handleUpdateMeetupJoinStatus(
        data?.getAMeetInfoGlobal.scheduleMeetMembers[0].meetingJoinStatus,
      ); //
    }
  }, [data?.getAMeetInfoGlobal.scheduleMeetMembers]);

  // if (!isUser) {
  //   return (
  //     <InviteContainer>
  //       {btnContainer(
  //         tenantLoginWithRedirectLink,
  //         false,
  //         `You are not logged in. Do you want to log in?`,
  //         "Login",
  //       )}
  //     </InviteContainer>
  //   );
  // }

  if (user?.email && !isCurrentUser) {
    return renderLoggedInDifferentEmail(() => window.location.reload());
  }

  if (isMeetupJoinStatusUpdated) {
    return (
      <InviteContainer>
        <div className="d-flex ai-center jc-center direction-col gap-20 mt-20">
          <Icon color="primary" icon={faBadgeCheck} size={48} />
          <strong>
            You have successfully updated the invite to join the meeting. You
            can close the tab.
          </strong>
        </div>
      </InviteContainer>
    );
  }

  const meetupInviteInfo = data?.getAMeetInfoGlobal;
  const meetupInviteMemberInfo =
    data?.getAMeetInfoGlobal.scheduleMeetMembers?.[0];

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-10" />
        {formattedDate}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {meetupInviteInfo?.name || "Meeting Name"}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {meetupInviteInfo?.description || "Meeting Description"}
      </p>
      <strong className="mt-10">{email || "user email"}</strong>
      <div className={styles.meetupLandingContainer__responseBox}>
        <span className={styles.meetupLandingContainer__responseBox__title}>
          Attending?
        </span>
        <button
          className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Yes ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
          onClick={() =>
            handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.Yes)
          }
        >
          Yes
        </button>
        <button
          className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Maybe ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
          onClick={() =>
            handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.Maybe)
          }
        >
          Maybe
        </button>
        <button
          className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
          onClick={() => handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.No)}
        >
          No
        </button>
      </div>

      <div className={styles.meetupLandingContainer__contentContainer}>
        <div className={styles.meetupLandingContainer__previewContainer}>
          <Textarea label="Add Note" />

          <div className="d-flex ai-center jc-center gap-20 mt-20">
            <Button
              variant="text"
              butSize="sm"
              color="default"
              onClick={handleDecline}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              butSize="sm"
              onClick={() =>
                handleUpdateScheduleMeetingStatus(meetupId, meetupJoinStatus)
              }
              disabled={updateStatusLoading}
            >
              {updateStatusLoading ? <Spinner /> : "Send"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetupLanding;

type InviteContainerProps = {
  children: React.ReactNode;
};

const InviteContainer = ({ children }: InviteContainerProps) => {
  return (
    <div className={styles.tenantInviteContainer}>
      <div className={styles.tenantInviteContainer__content}>
        <img
          className={styles.tenantInviteContainer__logo}
          src="/logo.png"
          alt="logo"
        />
        {children}
      </div>
    </div>
  );
};
