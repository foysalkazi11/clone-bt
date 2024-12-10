import Modal from "@atomic/molecules/Modal/Modal.component";
import React from "react";
import styles from "./IdleReminder.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faClockRotateLeft, faTimes } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Button from "@atomic/atoms/Button/Button.component";
import {
  useOnActivityStatusChange,
  useOnMeetupEndReminder,
} from "@av-meetup-react/hooks";
import useCountdown from "hooks/interface/useCountdown";
import useJoinMeetup from "../hooks/useJoinMeetup";
import playSound from "utils/playSound";
import { AVMeetupEndStatus } from "@av-meetup-core/enums/meetup-type";

const EdnReminder = () => {
  const { handleRedirect } = useJoinMeetup();
  // const [count, { startCountdown, stopCountdown, resetCountdown }] =
  //   useCountdown({
  //     countStart: 120,
  //   });
  //   console.log(count);

  const [showModal, setShowModal] = React.useState(false);
  const [remainingTime, setRemainingTime] = React.useState(0);
  const hideModal = () => {
    // resetCountdown();
    setShowModal(false);
    setRemainingTime(0);
  };
  const openModal = (remainingTime: number) => {
    setRemainingTime(remainingTime);
    setShowModal(true);
    // startCountdown();
    playSound();
  };
  useOnMeetupEndReminder((value) => {
    if (value) {
      console.log("End time reminder", value.remainingTime);
      openModal(value.remainingTime);
      setTimeout(() => {
        hideModal(); // Call hideModal after 30 seconds
      }, 30000); // 30000 milliseconds = 30 seconds
    }
  });

  // React.useEffect(() => {
  //   if (count === 0) {
  //     handleRedirect();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [count]);
  return (
    <Modal show={showModal}>
      <div className={styles.idleReminderContainer}>
        <header className="d-flex ai-center jc-between">
          <div className="d-flex ai-center gap-20">
            <Icon icon={faClockRotateLeft} />
            <h4 className={styles.idleReminderContainer__title}>
              End time reminder
            </h4>
          </div>
          <IconButton icon={faTimes} variant="primary" onClick={hideModal} />
        </header>

        <p className={styles.idleReminderContainer__description}>
          {`Meetup will be end within ${remainingTime} minutes`}
        </p>

        {/* <div
          className={styles.idleReminderContainer__countDownContentContainer}
        >
          <span
            className={
              styles.idleReminderContainer__countDownContentContainer__text
            }
          >
            Count down
          </span>
          <div
            className={
              styles.idleReminderContainer__countDownContentContainer__countDownContainer
            }
          >
            <span
              className={
                styles.idleReminderContainer__countDownContentContainer__count
              }
            >
              {formatTime(count)}
            </span>
          </div>
        </div> */}

        {/* <div className="d-flex ai-center jc-center gap-40">
          <Button variant="outlined" butSize="sm" onClick={handleRedirect}>
            Leave
          </Button>
          <Button variant="contained" butSize="sm" onClick={hideModal}>
            Stay
          </Button>
        </div> */}
      </div>
    </Modal>
  );
};

export default EdnReminder;

function formatTime(seconds: number) {
  // Ensure the input is a number
  if (isNaN(seconds) || seconds < 0) {
    throw new Error("Input must be a non-negative number");
  }

  // Calculate minutes and remaining seconds
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  // Format as two digits with leading zeros
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}`;
}

// Example Usage:
//console.log(formatTime(83)); // "01:23"
//console.log(formatTime(34)); // "00:34"
