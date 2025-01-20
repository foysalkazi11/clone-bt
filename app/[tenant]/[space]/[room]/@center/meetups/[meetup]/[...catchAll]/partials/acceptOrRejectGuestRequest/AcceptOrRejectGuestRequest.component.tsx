import Modal from "@atomic/molecules/Modal/Modal.component";
import React, { useEffect, useRef } from "react";
import styles from "./GuestAcceptAndReject.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Button from "@atomic/atoms/Button/Button.component";
import AudioPlay, {
  useAudioController,
} from "@atomic/atoms/Audio/AudioPlay.component";
import { faCircleCheck, faCircleXmark } from "@fortawesome/pro-light-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useMeetupContext } from "context/Meetup.context";
import { AVPermissions, AVSessionRequests } from "@av-meetup-core/types";
import { usePathname } from "next/navigation";
import { useAcceptOrDenyJoinRequest } from "hooks/api/meetup/useAcceptOrDenyJoinRequest";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useMeetup } from "@av-meetup-react/contexts/meetup/use-meetup";
import {
  MeetupParticipantProvider,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import { AVMeetupParticipantRoleType } from "@av-meetup-core/enums";

const AcceptOrRejectGuestRequest = () => {
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const pathName = usePathname();

  if (!currentMeetup) return null;
  const { id: meetupId, session } = currentMeetup;

  if (!session?.requests?.length) return null;
  if (pathName.includes("/participants")) return null;

  return (
    <>
      {session.requests.map((request) => (
        <AcceptOrDenyModal
          key={request.uuid}
          waitingRequest={request}
          sessionId={session._id || ""}
          meetupId={meetupId || ""}
        />
      ))}
    </>
  );
};

export default AcceptOrRejectGuestRequest;
type AcceptOrDenyModalProps = {
  waitingRequest: AVSessionRequests;
  meetupId: string;
  sessionId: string;
};
const AcceptOrDenyModal = ({
  waitingRequest,
  sessionId,
  meetupId,
}: AcceptOrDenyModalProps) => {
  const { uuid, displayName, email } = waitingRequest;
  const [showModal, setShowModal] = React.useState(false);
  const { handleAcceptOrRejectGuestJoinRequest, acceptLoading, rejectLoading } =
    useAcceptOrDenyJoinRequest();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { paly, pause } = useAudioController(audioRef);
  const { state } = useMeetup();
  const userInfo = JSON.parse(state.localParticipant?.metadata || "");

  const hideModal = () => {
    pause();
    // resetCountdown();
    setShowModal(false);
  };
  const openModal = () => {
    setShowModal(true);
    // startCountdown();
    paly();
  };

  useEffect(() => {
    openModal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (userInfo.role !== AVMeetupParticipantRoleType.Host) {
    return null;
  }

  return (
    <>
      <Modal show={showModal}>
        <div className={styles.idleReminderContainer}>
          <header className="d-flex ai-center jc-between">
            <div className="d-flex ai-center gap-20">
              <h4 className={styles.idleReminderContainer__title}>
                Join Request
              </h4>
            </div>
            <IconButton icon={faTimes} variant="primary" onClick={hideModal} />
          </header>

          <p className={styles.idleReminderContainer__description}>
            Want to join the meeting!
          </p>
          <div className={styles.idleReminderContainer__userInfo}>
            <Avatar src={""} size={24} />
            <span className={styles.idleReminderContainer__userInfo__name}>
              {displayName}
            </span>
          </div>

          <div className="d-flex ai-center jc-center gap-40">
            <Button
              className="d-flex ai-center jc-center gap-10"
              variant="text"
              butSize="sm"
              onClick={async () => {
                await handleAcceptOrRejectGuestJoinRequest(
                  uuid || "",
                  email || "",
                  sessionId || "",
                  meetupId || "",
                  true,
                );
                hideModal();
              }}
              style={{
                backgroundColor: "var(--color-accepted",
                color: "var(--color-white)",
              }}
              disabled={acceptLoading}
            >
              <span>Admit</span>{" "}
              {acceptLoading ? (
                <Spinner size={18} />
              ) : (
                <Icon icon={faCircleCheck} size={18} />
              )}
            </Button>
            <Button
              className="d-flex ai-center jc-center gap-10"
              variant="contained"
              butSize="sm"
              onClick={async () => {
                await handleAcceptOrRejectGuestJoinRequest(
                  uuid || "",
                  email || "",
                  sessionId || "",
                  meetupId || "",
                  false,
                );
                hideModal();
              }}
              style={{
                backgroundColor: "var(--color-rejected)",
                color: "var(--color-white)",
              }}
              disabled={rejectLoading}
            >
              <span>Deny</span>{" "}
              {rejectLoading ? (
                <Spinner size={18} />
              ) : (
                <Icon icon={faCircleXmark} size={18} />
              )}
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
