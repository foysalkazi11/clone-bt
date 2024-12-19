"use client";
import { format } from "date-fns";
import React from "react";
import styles from "./page.module.scss";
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
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { faCircleChevronRight } from "@fortawesome/pro-regular-svg-icons";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import Picked from "@atomic/organism/peek/Peek.component";
import PeekProvider from "@av-meetup-react/contexts/peek/peek.provider";
import { useTenant } from "context/Tenant.context";
import { useAuthSession } from "hooks/api/useAuthSession";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";

const MeetupLanding = () => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { meetupId, currentMeetups } = useMeetupContext();
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  //   const currentMeetup = React.useMemo(
  //     () => currentMeetups?.findMeetup(meetupId),
  //     [meetupId, currentMeetups],
  //   );

  const handleJoinMeet = () => {
    // TODO: Implement the join meetup logic
    // handleJoinMeet();
    //
  };
  const loading = false;
  const { idTokenString } = useAuthSession();
  const { slug: tenantId } = useTenant();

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
            <Button variant="outlined" butSize="sm">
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
