"use client";
import { format } from "date-fns";
import React from "react";
import styles from "./page.module.scss";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCalendarDays } from "@fortawesome/pro-regular-svg-icons";
import Button from "@atomic/atoms/Button/Button.component";

import { useTenant } from "context/Tenant.context";
import { useAuthSession } from "hooks/api/useAuthSession";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";

const MeetupLanding = () => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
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
