import { format } from "date-fns";
import React from "react";
import styles from "./MeetupLanding.module.scss";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendar,
  faCalendarDays,
  faMagnifyingGlass,
} from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useJoinMeetup from "../hooks/useJoinMeetup";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { faCircleChevronRight } from "@fortawesome/pro-regular-svg-icons";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import Picked from "@atomic/organism/peek/Peek.component";
import PeekProvider from "@av-meetup-react/contexts/peek/peek.provider";
import { useTenant } from "context/Tenant.context";
import { useAuthSession } from "hooks/api/useAuthSession";

const MeetupLanding = () => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { meetupId, currentMeetups } = useMeetupContext();
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(meetupId),
    [meetupId, currentMeetups],
  );

  const { handleJoinMeet, loading } = useJoinMeetup();
  const { idTokenString } = useAuthSession();
  const { slug: tenantId } = useTenant();

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-10" />
        {formattedDate}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {currentMeetup?.title}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {currentMeetup?.description}
      </p>
      <div className={styles.meetupLandingContainer__joinBtn}>
        <Button disabled={loading} onClick={handleJoinMeet} butSize="lg">
          {loading ? (
            <Spinner variant="white" size={20} />
          ) : (
            <div className="d-flex ai-center gap-20">
              <span>Enter Meetup</span>

              <Icon icon={faCircleChevronRight} size={20} />
            </div>
          )}
        </Button>
      </div>
      {/* <MeetupButton
        className={styles.meetupLandingContainer__joinBtn}
        butText="Enter Meetup"
        onClick={handleJoinMeet}
        loading={loading}
        variant="primary"
      /> */}
      <div className={styles.meetupLandingContainer__contentContainer}>
        <div className={styles.meetupLandingContainer__previewContainer}>
          <div className="d-flex ai-center jc-center gap-10 pb-20">
            <IconButton icon={faMagnifyingGlass} variant="secondaryLight" />
            <h2 className={styles.meetupLandingContainer__previewTitle}>
              Mirror
            </h2>
          </div>
          <PreviewProvider>
            <Mirror showJoinButton={false} />
          </PreviewProvider>
        </div>
        {idTokenString && meetupId ? (
          <PeekProvider token={idTokenString} tenantId={tenantId}>
            <Picked meetupId={meetupId} />
          </PeekProvider>
        ) : null}
      </div>
    </div>
  );
};

export default MeetupLanding;
