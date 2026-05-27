"use client";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import styles from "../partials/page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCalendarDays, faPlus } from "@fortawesome/pro-regular-svg-icons";
import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_A_MEETUP_INFO_GLOBAL,
  UPDATE_USER_MEETING_JOIN_STATUS,
} from "@graphql/meetup.graphql";
import { useUser } from "context/Auth.context";
import InviteContainer, {
  useInviteUserUtilityFunction,
} from "../../../partials/InviteContainer.component";
import { useParams, useRouter, usePathname, useSearchParams } from "next/navigation";
import { MeetingJoinStatusEnum } from "@type/graphql";
import { faBadgeCheck } from "@fortawesome/pro-solid-svg-icons";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "library/notification";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faMinus } from "@fortawesome/pro-light-svg-icons";

type MeetupConfirmationProps = {
  redirectLink?: string;
};
const MeetupConfirmation = (props: MeetupConfirmationProps) => {
  const searchParamsHook = useSearchParams();
  const { tenant } = useParams() as Params;
  const [isMeetupJoinStatusUpdated, setIsMeetupStatusUpdated] = useState(false);
  const [meetupJoinStatus, setMeetupJoinStatus] =
    useState<MeetingJoinStatusEnum>(MeetingJoinStatusEnum.Waiting);
  const [isAddNote, setIsAddNote] = useState(false);
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const token = searchParamsHook.get("itk") ?? "";
  const email = searchParamsHook.get("email") ?? "";
  const meetupId = searchParamsHook.get("meetupId") ?? "";
  const space = searchParamsHook.get("space") ?? "";
  const { renderLoggedInDifferentEmail, handleDecline, btnContainer } =
    useInviteUserUtilityFunction(email, token);
  const user = useUser();
  const isUser = useMemo(() => user?.id, [user?.id]);

  const isCurrentUser = useMemo(
    () => user?.email === email,
    [email, user?.email],
  );
  const router = useRouter();
  const pathname = usePathname();
  const meetupRedirectUrl = useMemo(() => `/${tenant}/home/meetups`, [tenant]);
  const { data } = useQuery(GET_A_MEETUP_INFO_GLOBAL, {
    variables: {
      input: { meetId: meetupId, email, joinStatus: MeetingJoinStatusEnum.Yes },
    },
    skip: !meetupId || !email,
    fetchPolicy: "cache-and-network",
  });
  const [updateScheduleMeetingStatus, { loading: updateStatusLoading }] =
    useMutation(UPDATE_USER_MEETING_JOIN_STATUS);

  const getFullPath = () => {
    const searchString = new URLSearchParams(searchParamsHook as unknown as Record<string, string>).toString();
    return `${pathname}${searchString ? `?${searchString}` : ""}`;
  };

  const handleUpdateMeetupJoinStatus = async (
    joinStatus: MeetingJoinStatusEnum,
    meetId: string = "",
  ) => {
    setMeetupJoinStatus(joinStatus);
    if (meetId) {
      handleUpdateScheduleMeetingStatus(meetId, joinStatus);
    }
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
  const redirectLink = (showNotification: boolean = false) => {
    const currentPath = getFullPath();
    const encodedRedirectUrl = encodeURIComponent(currentPath);
    router.push(
      `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
    );
  };

  useEffect(() => {
    if (data?.getAMeetInfoGlobal.scheduleMeetMembers?.[0]?.meetingJoinStatus) {
      handleUpdateMeetupJoinStatus(
        data?.getAMeetInfoGlobal.scheduleMeetMembers[0].meetingJoinStatus,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    return renderLoggedInDifferentEmail(
      () => window.location.reload(),
      <strong>
        You are signed in as:{" "}
        <span className={styles.meetupLandingContainer__smallText}>
          {user?.email}
        </span>{" "}
        and your invite is for{" "}
        <span className={styles.meetupLandingContainer__smallText}>
          {email}
        </span>
      </strong>,
      "Switch",
      "Stay",
    );
  }

  if (isMeetupJoinStatusUpdated) {
    return (
      <InviteContainer>
        <div className="flex items-center justify-center flex-col gap-5 mt-5">
          <Icon color="primary" icon={faBadgeCheck} size={48} />
          <span style={{ fontWeight: "600", color: "var(--foreground-dark)" }}>
            Response Confirmed
          </span>
          <strong> You can now close the window.</strong>
        </div>
      </InviteContainer>
    );
  }

  const meetupInviteInfo = data?.getAMeetInfoGlobal;
  const meetupInviteMemberInfo =
    data?.getAMeetInfoGlobal.scheduleMeetMembers?.[0];
  //console.log(meetupInviteInfo);
  // formatEventTime(
  //   meetup.startTime?.toString() as string,
  //   meetup.endTime?.toString() as string,
  //   meetup.duration as number,
  // );

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-2" />
        {formattedDate}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {meetupInviteInfo?.name || "Meeting Name"}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {meetupInviteInfo?.description || "Meeting Description"}
      </p>
      <div className="flex items-center gap-2 mt-5">
        {isUser ? (
          <strong>{`${user.name} (${email})`}</strong>
        ) : (
          <strong>{email}</strong>
        )}
      </div>

      <div className="flex flex-col">
        <div className={styles.meetupLandingContainer__responseBox}>
          <span className={styles.meetupLandingContainer__responseBox__title}>
            Attending?
          </span>
          <button
            className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Yes ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.Yes, meetupId)
            }
          >
            Yes
          </button>
          <button
            className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Maybe ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(
                MeetingJoinStatusEnum.Maybe,
                meetupId,
              )
            }
          >
            Maybe
          </button>
          <button
            className={`${styles.meetupLandingContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetupLandingContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.No, meetupId)
            }
          >
            No
          </button>
        </div>
        <div className="flex items-center gap-2 mt-5">
          <IconButton
            onClick={() => setIsAddNote((pre) => !pre)}
            icon={isAddNote ? faMinus : faPlus}
            size={24}
            variant="primary"
          />
          <span className={styles.meetupLandingContainer__responseBox__title}>
            Add Note
          </span>
        </div>
      </div>

      {isAddNote ? (
        <div className={styles.meetupLandingContainer__contentContainer}>
          <div className={styles.meetupLandingContainer__previewContainer}>
            <Textarea label="Add Note" />

            <div className="flex items-center justify-center gap-5 mt-5">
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
      ) : null}
    </div>
  );
};

export default MeetupConfirmation;
