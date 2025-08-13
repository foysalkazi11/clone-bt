"use client";
import Modal from "@atomic/molecules/Modal/Modal.component";
import React, { useRef } from "react";
import styles from "./IdleReminder.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faClockRotateLeft, faTimes } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Button from "@atomic/ui/button/default/Button.component";
import { useOnActivityStatusChange } from "@av-meetup-react/hooks";
import useCountdown from "hooks/interface/useCountdown";
import useJoinMeetup from "../hooks/useJoinMeetup";
import AudioPlay, {
  useAudioController,
} from "@atomic/atoms/Audio/AudioPlay.component";

const IdleReminder = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { handleRedirect, handleLeaveMeetup } = useJoinMeetup();
  const [count, { startCountdown, stopCountdown, resetCountdown }] =
    useCountdown({
      countStart: 120,
    });
  //   console.log(count);
  const [showModal, setShowModal] = React.useState(false);
  const { paly, pause } = useAudioController(audioRef);
  // const checkSpeakerStart = useCallback(() => {
  //   if (audioRef.current && audioRef.current.paused) {
  //     audioRef.current.play();
  //   }
  // }, []);

  // const checkSpeakerStop = useCallback(() => {
  //   if (audioRef.current && !audioRef.current.paused) {
  //     audioRef.current.pause();
  //   }
  // }, []);

  const leaveMeetup = () => {
    try {
      handleLeaveMeetup();
      handleRedirect();
    } catch (error) {
      console.log(error);
    }
  };

  const hideModal = () => {
    pause();
    resetCountdown();
    setShowModal(false);
  };
  const openModal = () => {
    setShowModal(true);
    startCountdown();
    paly();
  };
  useOnActivityStatusChange((value) => {
    if (value) {
      console.log("Activity status changed:", value);
      openModal();
    }
  });

  React.useEffect(() => {
    if (count === 0) {
      leaveMeetup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);
  return (
    <>
      <Modal show={showModal} style={{ maxWidth: "28.125rem" }}>
        <div className={styles.idleReminderContainer}>
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <Icon icon={faClockRotateLeft} color="primary" />
              <h4 className={styles.idleReminderContainer__title}>
                Are you still online ?
              </h4>
            </div>
            <IconButton icon={faTimes} variant="primary" onClick={hideModal} />
          </header>

          <p className={styles.idleReminderContainer__description}>
            There has not been any activity in the Meetup, so this session will
            be ended soon. Do you want to stay in the Meetup?
          </p>

          <div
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
          </div>

          <div className="flex items-center justify-center gap-10">
            <Button
              variant="text"
              butSize="sm"
              onClick={leaveMeetup}
              color="default"
            >
              Leave
            </Button>
            <Button variant="contained" butSize="sm" onClick={hideModal}>
              Stay
            </Button>
          </div>
        </div>
      </Modal>
      <AudioPlay
        audioRef={audioRef}
        src="/assets/audio/notification-beep.mp3"
      />
    </>
  );
};

export default IdleReminder;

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
