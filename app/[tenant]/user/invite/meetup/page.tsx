"use client";
import { format } from "date-fns";
import React, { useMemo } from "react";
import styles from "./page.module.scss";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCalendarDays } from "@fortawesome/pro-regular-svg-icons";
import Button from "@atomic/atoms/Button/Button.component";

import { useTenant } from "context/Tenant.context";
import { useAuthSession } from "hooks/api/useAuthSession";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { useLazyQuery } from "@apollo/client";
import { GET_A_MEETUP_INFO_GLOBAL } from "@graphql/meetup.graphql";
import { useUser } from "context/Auth.context";
import { useAuthMethod } from "context/Auth.context";

const MeetupLanding = ({ searchParams, params }: PageProps) => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { itk: token, email = "", meetupId = "", space = "" } = searchParams;

  const [getAMeetupInfoGlobal] = useLazyQuery(GET_A_MEETUP_INFO_GLOBAL);
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  //   const currentMeetup = React.useMemo(
  //     () => currentMeetups?.findMeetup(meetupId),
  //     [meetupId, currentMeetups],
  //   );

  // const user = useUser();

  // const authMethods = useAuthMethod();
  // const isUser = useMemo(() => user?.id, [user?.id]);
  // const isCurrentUser = useMemo(
  //   () => user?.email === email,
  //   [email, user?.email],
  // );

  // const renderLoggedInDifferentEmail = () => (
  //   <InviteContainer>
  //     {btnContainer(
  //       handleSingOut,
  //       false,
  //       `You are logged in with a different email. Do you want to log out?`,
  //       "Logout",
  //     )}
  //   </InviteContainer>
  // );

  // const loading = () => <Loader />;

  // if (space) {
  //   if (!isUser) {
  //     loading();
  //   }

  //   if (user?.email && !isCurrentUser) {
  //     return renderLoggedInDifferentEmail();
  //   }

  //   return (
  //     <InviteContainer>
  //       {btnContainer(
  //         handleSpaceAccept,
  //         loadingSpaceInvite,
  //         `You are invited to join this "${space}" space under the "${tenant}" tenant.`,
  //       )}
  //     </InviteContainer>
  //   );
  // }

  // if (!isUser) {
  //   loading();
  // }

  // if (user?.email && !isCurrentUser) {
  //   return renderLoggedInDifferentEmail();
  // }

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-10" />
        {formattedDate}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {"Blending 101 Foundations Meeting"}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {"Exploring the healthy sophistication of refreshing cocktail blends."}
      </p>
      <div className={styles.meetupLandingContainer__responseBox}>
        <span className={styles.meetupLandingContainer__responseBox__title}>
          Attending?
        </span>
        <button className={styles.meetupLandingContainer__responseBox__button}>
          Yes
        </button>
        <button className={styles.meetupLandingContainer__responseBox__button}>
          Maybe
        </button>
        <button className={styles.meetupLandingContainer__responseBox__button}>
          No
        </button>
      </div>

      <div className={styles.meetupLandingContainer__contentContainer}>
        <div className={styles.meetupLandingContainer__previewContainer}>
          <Textarea label="Add Note" />

          <div className="d-flex ai-center jc-center gap-20 mt-20">
            <Button variant="text" butSize="sm" color="default">
              Cancel
            </Button>
            <Button variant="contained" butSize="sm">
              Send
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
          src="/BigTopa_logo_with_name.svg"
          alt="logo"
        />
        {children}
      </div>
    </div>
  );
};
