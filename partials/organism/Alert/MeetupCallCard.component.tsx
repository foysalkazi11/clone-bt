// partials/organism/Alert/Call.component.tsx
import React, { useEffect, useMemo, useState } from "react";
import styles from "./Call.module.scss";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faEnvelope,
  faPause,
  faPhone,
  faPhoneHangup,
  IconDefinition,
} from "@fortawesome/pro-solid-svg-icons";
import { faStopwatch, faWebcam } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import WaveAnimation from "@atomic/atoms/svg/WaveAnimation.component";
import DotAnimation from "@atomic/atoms/svg/DotAnimation.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import TippyTooltip, { TippyPopover } from "library/tippy";

export interface MeetupCallCardProps {
  show: boolean;
  onJoin?: () => void;
  onReject?: () => void;
  onJoiningSoon?: (value: number) => void;
  onMessage?: () => void;
  onWait?: () => void;
  onHangup?: () => void;
  onLeaveMeeting?: () => void;
  onCallNavigateToVideo: () => void;
  switchToVideo?: () => void;
  onLeaveMeetingForAll?: () => void;
  users: {
    _id: string;
    displayName: string;
  }[];
  subText: string;
  indicatorIcon?: IconDefinition;
  cardUser: "Caller" | "Receiver";
  loading?: boolean;
  isInAlreadyMeetup?: boolean;
  feedBackText?: React.ReactNode;
  startRingTone?: boolean;
  isCardDisable?: boolean;
}

const MeetupCallCard: React.FC<MeetupCallCardProps> = (props) => {
  const {
    show = false,
    onJoin = () => {},
    onReject = () => {},
    onJoiningSoon = () => {},
    onHangup = () => {},
    onMessage = () => {},
    onWait = () => {},
    users = [],
    subText = "Calling you",
    indicatorIcon = faWebcam,
    cardUser = "Receiver",
    loading = false,
    isInAlreadyMeetup = false,
    feedBackText = "",
    startRingTone = true,
    isCardDisable = false,
  } = props;
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);
  const endRingtone = () => {
    if (ringtone) {
      ringtone.pause();
      ringtone.currentTime = 0;
    }
  };

  const handleJoin = () => {
    endRingtone();
    onJoin();
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRingtone(new Audio(`/assets/audio/call.mp3`));
    }
    //setCalling(dummyCall);
  }, []);

  if (!show) return null;

  return (
    <Modal show={show} width={305} height={200} className={styles.call}>
      <div
        className={`${styles.call__contentContainer} ${isCardDisable && "opacity-80 pointer-events-none"}`}
      >
        <span className={styles.call__avatar}>
          <AvatarGrid size={60} participants={users} />
        </span>
        <section className={styles.call__users}>
          {cardUser === "Caller" && <span>{subText}</span>}
          <p>{users.map((user) => user.displayName).join(", ")}</p>
          {cardUser === "Receiver" && <span>{subText}</span>}
          <Icon icon={indicatorIcon} color="primary" />
        </section>
        <div className="py-2">
          {cardUser === "Receiver" && <WaveAnimation />}
          {cardUser === "Caller" && <DotAnimation />}
        </div>
        <div className="py-2">{feedBackText}</div>
        <DirectCallActionButtons {...props} onJoin={handleJoin} />
      </div>
    </Modal>
  );
};

export const DirectCallActionButtons = (
  props: MeetupCallCardProps & {
    showActionBtnLabel?: boolean;
    className?: string;
  },
) => {
  const {
    onJoin,
    onReject,
    onJoiningSoon,
    onHangup,
    onMessage,
    onWait,
    onLeaveMeeting,
    onLeaveMeetingForAll,
    cardUser = "Receiver",
    isInAlreadyMeetup = false,
    showActionBtnLabel = true,
    className = "",
  } = props;
  return (
    <footer className={`${styles.call__actions} ${className}`}>
      {cardUser === "Receiver" && (
        <>
          {onJoin && (
            <ActionButton
              icon={faPhone}
              color="#22C55E"
              onClick={onJoin}
              label={isInAlreadyMeetup ? "Answer New Call" : "Answer"}
              showLabel={showActionBtnLabel}
            />
          )}

          {onJoiningSoon && (
            <Menu
              items={[
                {
                  title: "2 Min",
                  icon: faStopwatch,
                  handler: () => onJoiningSoon(2),
                },
                {
                  title: "5 Min",
                  icon: faStopwatch,
                  handler: () => onJoiningSoon(5),
                },
                {
                  title: "10 Min",
                  icon: faStopwatch,
                  handler: () => onJoiningSoon(10),
                },
                {
                  title: "15 Min",
                  icon: faStopwatch,
                  handler: () => onJoiningSoon(15),
                },
              ]}
            >
              <ActionButton
                icon={faPause}
                color="#EAB308"
                // onClick={onJoiningSoon}
                label="Join Soon"
                showLabel={showActionBtnLabel}
              />
            </Menu>
          )}
          {onReject && (
            <ActionButton
              icon={faPhoneHangup}
              color="#EF4444"
              onClick={onReject}
              label="Decline"
              showLabel={showActionBtnLabel}
            />
          )}
        </>
      )}
      {cardUser === "Caller" && (
        <>
          {onMessage && (
            <ActionButton
              icon={faEnvelope}
              color="#22C55E"
              onClick={onMessage}
              label={"Message"}
              showLabel={showActionBtnLabel}
            />
          )}
          {onWait && (
            <ActionButton
              icon={faPause}
              color="#EAB308"
              onClick={onWait}
              label="Wait"
              showLabel={showActionBtnLabel}
            />
          )}
          {onHangup && (
            <ActionButton
              icon={faPhoneHangup}
              color="#EF4444"
              onClick={onHangup}
              label="Hangup"
              showLabel={showActionBtnLabel}
            />
          )}
        </>
      )}
    </footer>
  );
};

type ActionButtonType = IconButtonProps & {
  label?: string;
  showLabel?: boolean;
  tooltipContent?: React.ReactNode;
};
export const ActionButton = ({
  label,
  showLabel = true,
  tooltipContent = "",
  ...rest
}: ActionButtonType) => {
  return (
    <TippyTooltip arrow={false} content={tooltipContent}>
      <div className="flex flex-col justify-center items-center text-center">
        <IconButton
          // icon={faPhone}
          // color="#22c55e"
          iconColor="#fff"
          size={36}
          iconSize={20}
          variant="none"
          {...rest}
        />
        {showLabel && label && <span>{label}</span>}
      </div>
    </TippyTooltip>
  );
};

export type FeedbackTextProps = {
  notificationType: "Accept" | "Reject" | "joining soon" | "wait" | "";
  text: string;
};

export const FeedbackText: React.FC<FeedbackTextProps> = ({
  notificationType,
  text,
}) => {
  const getBackgroundColor = () => {
    switch (notificationType) {
      case "Accept":
        return "bg-green-100 text-green-800";
      case "Reject":
        return "bg-red-100 text-red-800";
      case "joining soon":
        return "bg-yellow-100 text-yellow-800";
      case "wait":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!text || !notificationType) {
    return null;
  }

  return (
    <div
      className={`flex items-center justify-center px-3 py-1 rounded-sm text-sm font-medium text-[var(--foreground-light)] ${getBackgroundColor()}`}
    >
      {text}
    </div>
  );
};

export default MeetupCallCard;
