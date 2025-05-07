"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { playRingtone } from "utils/ui/playNotification";
import {
  whisperMeetDefaultData,
  useMeetupContext,
  WhisperMeetEventEnum,
  WhisperMeetState,
} from "context/Meetup.context";
import { useMeetup, useMeetupParticipant } from "@av-meetup-react/contexts";
import MeetupCallCard, {
  ActionButton,
  DirectCallActionButtons,
  FeedbackText,
  FeedbackTextProps,
  MeetupCallCardProps,
} from "./MeetupCallCard.component";
import { useDirectCallNotifications } from "@av-meetup-react/hooks";

import {
  faCirclePause,
  faEarListen,
  faEllipsisVertical,
  faInfoCircle,
  faMicrophone,
  faMicrophoneSlash,
  faPhone,
  faRectangleXmark,
  faTimes,
  faUserPlus,
  faWebcam,
} from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ReactDOM from "react-dom";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import styles from "./MeetupDirectCall.module.scss";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import useCountUp from "hooks/utils/useCountUp";
import useCountDown from "hooks/utils/useCountDown";
import {
  faDesktop,
  faEnvelope,
  faPause,
  faPhoneHangup,
  faPhone as faPhoneSolid,
  faPlay,
} from "@fortawesome/pro-solid-svg-icons";
import { faStopwatch } from "@fortawesome/pro-regular-svg-icons";
import MeetupTimerDuration, {
  TMeetupTimer,
} from "@atomic/ui/meetup/meetupDuration/MeetupTimerDuration.component";
import useLocalStorage from "hooks/utils/useLocalStorage";
import withMeetupParticipantProvider from "@atomic/hoc/meetup/withMeetupParticipantProvider";
import { useWhisperDataChannel } from "@av-meetup-react/hooks/useWhisperCalling";

const MeetupWhisperCall = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);
  const [callerRingtone, setCallerRingtone] = useState<HTMLAudioElement | null>(
    null,
  );
  const { state, actions, service } = useMeetup();

  const { space, room, meetup: meetupId } = useParams();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const { meetupWhisperMeet } = useMeetupContext();
  const { startConversation, loading: startConversationLoading } =
    useStartConversation();
  const {
    state: {
      show,
      userSide,
      receiverData,
      currentStatus,
      callerData,
      currentFeedbackData,
      joiningSoonDelayMinutes,
      callViewType,
      actionButDisable,
    },
    setWhisperMeetState,
  } = meetupWhisperMeet;

  const { initiate, accept, reject, hang } = useWhisperDataChannel({
    onInitiated: (data) => {
      console.log("onMeetInitiated", data);
      if (ringtone && !callerData) {
        playRingtone(ringtone, 5000, () => {});
      }
      if (callerRingtone && callerData) {
        playRingtone(callerRingtone, 5000, () => {});
      }
      setWhisperMeetState((pre) => ({
        ...pre,
        userSide: callerData?.userId ? "Caller" : "Receiver",
        show: true,
        actionButDisable: false,
        currentStatus: WhisperMeetEventEnum.INITIATED,
        // receiverData: {
        //   ...pre?.receiverData,
        //   userId: data.receiver.userId,
        //   ...data?.receiver,
        // },
        // callerData: {
        //   ...pre?.callerData,
        //   userId: data.caller.userId,
        //   ...data?.caller,
        // },
        currentFeedbackData: pre?.currentFeedbackData
          ? { ...pre?.currentFeedbackData, ...data }
          : data,
      }));
    },
    onAccepted: (data) => {
      console.log("onMeetAccepted", data);
      endRingtone();
      setWhisperMeetState((pre) => ({
        ...pre,
        callViewType: "Banner",
        currentStatus: WhisperMeetEventEnum.ACCEPTED,
        currentFeedbackData: pre?.currentFeedbackData
          ? { ...pre?.currentFeedbackData, ...data }
          : data,
      }));
    },
    onRejected: (data) => {
      endRingtone();
      console.log("onMeetRejected", data);
      setWhisperMeetState((pre) => ({
        ...pre,
        currentStatus: WhisperMeetEventEnum.REJECTED,
        currentFeedbackData: pre?.currentFeedbackData
          ? { ...pre?.currentFeedbackData, ...data }
          : data,
      }));
      setTimeout(() => {
        setWhisperMeetState((pre) => ({
          ...pre,
          ...whisperMeetDefaultData,
        }));
      }, 3000);
    },
    onHanged(data) {
      console.log("onMeetHangup", data);
      endRingtone();
      setWhisperMeetState((pre) => ({
        ...pre,
        ...whisperMeetDefaultData,
      }));
    },
  });

  const endRingtone = useCallback(() => {
    if (ringtone) {
      ringtone.pause();
      ringtone.currentTime = 0;
    }
    if (callerRingtone) {
      callerRingtone.pause();
      callerRingtone.currentTime = 0;
    }
  }, [ringtone, callerRingtone]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRingtone(new Audio(`/assets/audio/call.mp3`));
      setCallerRingtone(new Audio("/assets/audio/phone-calling-caller.mp3"));
    }
  }, []);

  const feedBackText = React.useMemo(() => {
    let feedback: FeedbackTextProps = { notificationType: "", text: "" };
    switch (currentStatus) {
      case WhisperMeetEventEnum.NOT_ANSWERED:
        feedback = { notificationType: "Reject", text: "NO ANSWER" };
        break;
      case WhisperMeetEventEnum.REJECTED:
        feedback = { notificationType: "Reject", text: "DECLINE" };
        break;
      case WhisperMeetEventEnum.JOIN_SOON:
        feedback = {
          notificationType: "joining soon",
          text: `JOINING SOON ${joiningSoonDelayMinutes} MIN`,
        };
        break;
      case WhisperMeetEventEnum.ON_HOLD:
        feedback = {
          notificationType: "wait",
          text: `HOLD`,
        };
        break;

      default:
        break;
    }
    return feedback;
  }, [currentStatus, joiningSoonDelayMinutes]);

  const directCallProps: MeetupCallCardProps = useMemo(() => {
    return {
      feedBackText: <FeedbackText {...feedBackText} />,
      startRingTone: userSide === "Caller" ? false : true,
      show: show,
      isCardDisable: actionButDisable,
      users:
        userSide === "Caller"
          ? [
              {
                _id: receiverData?.userId || receiverData?._id,
                displayName: receiverData?.displayName,
              },
            ]
          : [
              {
                _id: callerData?.userId || callerData?._id,
                displayName: callerData?.displayName,
              },
            ],
      cardUser: userSide,
      subText:
        userSide === "Caller" ? "You are Whispering to" : "whispering to you",
      onJoin: async () => {
        endRingtone();
        await accept(callerData?.userId || currentFeedbackData?.caller?.userId);
      },
      onReject: async () => {
        endRingtone();
        try {
          await reject(
            callerData?.userId || currentFeedbackData?.caller?.userId,
          );
          setWhisperMeetState((pre) => ({
            ...pre,
            ...whisperMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onHangup: async () => {
        endRingtone();
        try {
          await hang(
            receiverData?.userId || currentFeedbackData?.receiver?.userId,
          );
          setWhisperMeetState((pre) => ({
            ...pre,
            ...whisperMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onMessage: async () => {
        try {
          endRingtone();
          await reject(
            callerData?.userId || currentFeedbackData?.caller?.userId,
          );
          if (userSide === "Caller") {
            // startConversation([
            //   receiverData?.userId || currentFeedbackData?.receiver?.userId,
            // ]);
          }
          if (userSide === "Receiver") {
            // startConversation([
            //   callerData?.userId || currentFeedbackData?.caller?.userId,
            // ]);
          }
          setWhisperMeetState((pre) => ({
            ...pre,
            ...whisperMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
        // sendMessage("Message");
      },
      // onLeaveMeeting: async () => {
      //   endRingtone();

      //     setWhisperMeetState((pre) => ({
      //       ...pre,
      //       ...whisperMeetDefaultData,
      //     }));

      // },

      isInAlreadyMeetup: false,
      indicatorIcon: faEarListen,
    };
  }, [
    feedBackText,
    userSide,
    show,
    actionButDisable,
    receiverData?.userId,
    receiverData?._id,
    receiverData?.displayName,
    callerData?.userId,
    callerData?._id,
    callerData?.displayName,
    endRingtone,
    accept,
    currentFeedbackData?.caller?.userId,
    currentFeedbackData?.receiver?.userId,
    reject,
    setWhisperMeetState,
    hang,
  ]);

  const bannerInfo = useMemo(() => {
    let info = {
      title: "",
      description: "",
    };
    switch (currentStatus) {
      case WhisperMeetEventEnum.ACCEPTED:
        if (userSide === "Caller") {
          info = {
            title: `You are whispering with ${receiverData?.displayName}`,
            description: "",
          };
        } else {
          info = {
            title: `You received a call from ${callerData?.displayName}`,
            description: "",
          };
        }
        break;

      default:
        break;
    }
    return info;
  }, [
    callerData?.displayName,
    currentStatus,
    receiverData?.displayName,
    userSide,
  ]);

  if (!show) return null;
  if (callViewType === "Banner") {
    return (
      <DCBannerPortal
        directCallData={meetupWhisperMeet.state}
        directCallProps={directCallProps}
        // removeBanner={(id) => onDecline()}
        banners={[
          {
            icon: faPhone,
            variant: currentStatus || WhisperMeetEventEnum.INITIATED,
            id: currentStatus?.toString() || "default-banner",
            // title: "Push Notification",
            // description:
            //   "Please allow push notification to receive notifications",
            actions: [],
            onAction: directCallProps?.onLeaveMeeting,
            ...bannerInfo,
          },
        ]}
      />
    );
  }

  return <MeetupCallCard {...directCallProps} />;
};

export default MeetupWhisperCall;

type TBanner = {
  id: string;
  title: string;
  description: string;
  icon?: TFontawesomeIcon;
  variant: WhisperMeetEventEnum;
  options?: {
    autoclose?: boolean;
    timeout?: number;
  };
  actions?: {
    label: string;
    handler: () => void | string;
  }[];
  onAction?: () => void;
  onClose?: (id: string) => void;
};

interface BannerProps {
  banners: TBanner[];
  // removeBanner: (id: string) => void;
  directCallData: WhisperMeetState;
  directCallProps: MeetupCallCardProps;
}
const DCBannerPortal: React.FC<BannerProps> = (bannerProps) => {
  const [mounted, setMounted] = React.useState(false);
  // const removeBanner = (id: string) => {
  //   setBanners(banners.filter((banner) => banner.id !== id));
  // };

  React.useEffect(() => setMounted(true), []);
  // return mounted
  //   ? ReactDOM.createPortal(
  //       <Banner {...bannerProps} />,
  //       document?.getElementById("banner-portal")!,
  //     )
  //   : null;
  return <Banner {...bannerProps} />;
};

const Banner = withMeetupParticipantProvider((props: BannerProps) => {
  const { banners, directCallData, directCallProps } = props;
  const [meetupTimer, setMeetupTimer] = useLocalStorage<TMeetupTimer>(
    "meetupTimer",
    "DURATION",
  );
  const { state, actions } = useMeetup();
  const { state: participantState } = useMeetupParticipant();

  const timerMenu: TMenu[] = React.useMemo(() => {
    const menu = [
      {
        title: "Switch to Video",
        icon: faWebcam,
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
      },
      {
        title: "Screen Share",
        icon: faDesktop,
        isSelected: state.isScreenShared,
        handler: () =>
          state.isScreenShared
            ? actions.stopScreenShare()
            : actions.startScreenShare(),
      },
      {
        title: "Add User",
        icon: faUserPlus,
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
      },
      {
        title: "Pause",
        icon: faCirclePause,
        handler: () =>
          participantState.isPaused ? actions.resume() : actions.pause(true),
        isSelected: participantState.isPaused,
      },
      {
        title: state.isMicrophoneEnabled ? "Mute" : "UnMute",
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
        icon: state.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash,
        isSelected: state.isMicrophoneEnabled,
        handler: () => {
          return state.isMicrophoneEnabled
            ? actions.disableMicrophone()
            : actions.enableMicrophone();
        },
      },
      {
        title: "Leave Call",
        icon: faRectangleXmark,
        // isSelected: "TIMER" === meetupTimer,
        handler: directCallProps?.onLeaveMeeting,
      },
      {
        title: "End For All",
        icon: faRectangleXmark,
        // isSelected: "TIMER" === meetupTimer,
        handler: directCallProps?.onLeaveMeetingForAll,
      },
    ];
    return menu;
  }, [
    state.isScreenShared,
    state.isMicrophoneEnabled,
    participantState.isPaused,
    directCallProps?.onLeaveMeeting,
    directCallProps?.onLeaveMeetingForAll,
    actions,
  ]);

  // Extract action rendering to a memoized function
  const renderActions = React.useCallback(
    (banner: TBanner) => {
      if (!banner?.variant) return null;

      switch (banner.variant) {
        case WhisperMeetEventEnum.ACCEPTED:
          // const timeStamp = directCallData?.meetInfo?.session?.startedAt;
          return (
            <div className="flex items-center gap-4">
              {directCallData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onReject}
                    tooltipContent="End"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onHangup}
                    tooltipContent="Hangup"
                  />
                </>
              )}
            </div>
          );

        default:
          return null;
      }
    },
    [directCallData?.userSide, directCallProps],
  );
  const timeStamp = React.useMemo(
    () => directCallData?.meetInfo?.session?.startedAt,
    [directCallData?.meetInfo?.session?.startedAt],
  );
  // top-[var(--header)] md:top-0 w-full  lg:w-1/2 lg:translate-x-1/2
  return (
    <ul>
      {banners.map((banner) => (
        <li key={banner.id} className={`banner relative`}>
          <div
            className={`banner__main pr-8 pl-4 md:pl-0 md:pr-4 flex items-center justify-between gap-4`}
          >
            <div className="flex items-center gap-4 md:gap-8">
              <div className="flex items-center">
                <Icon
                  icon={banner?.icon || faInfoCircle}
                  size={30}
                  className="banner__icon ml-5"
                />
                <div className={`banner__content hidden md:block`}>
                  <h3>{banner.title}</h3>
                  <p>{banner.description}</p>
                </div>
              </div>

              <div className="banner__actions">{renderActions(banner)}</div>
            </div>

            <div className="flex items-center gap-6">
              {directCallData?.currentStatus ===
                WhisperMeetEventEnum.ACCEPTED && (
                <>
                  <MeetupTimerDuration
                    timeStamp={timeStamp}
                    meetupTimer={meetupTimer}
                    setMeetupTimer={setMeetupTimer}
                  />
                  <Menu items={timerMenu} placement="bottom-end">
                    <Icon
                      className="cursor-pointer"
                      size={20}
                      color="grey"
                      icon={faEllipsisVertical}
                    />
                  </Menu>
                </>
              )}
              {directCallData?.currentStatus ===
                WhisperMeetEventEnum.JOIN_SOON && (
                <CountDownTimer
                  initialMinutes={directCallData?.joiningSoonDelayMinutes || 5}
                />
              )}
              {directCallData?.currentStatus ===
                WhisperMeetEventEnum.ON_HOLD && <CountUpTimer />}

              {/* <Icon
                onClick={directCallProps?.onLeaveMeeting}
                className="cursor-pointer"
                icon={faTimes}
                size={20}
                color="grey"
              /> */}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
});

type MeetupDurationWithMenuProps = {
  startTime: string;
  endCall?: () => void;
  endCallForAll?: () => void;
};
const MeetupDurationWithMenu = ({
  startTime,
  endCall = () => {},
  endCallForAll = () => {},
}: MeetupDurationWithMenuProps) => {
  const stableStartTime = React.useRef(
    new Date(Number(startTime) || Date.now()),
  );
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(stableStartTime.current);

  // console.log("MeetupDurationWithMenu rendered", MeetupDurationWithMenu);

  return (
    <div
      className={`${styles.durationBox} ${styles["durationBox--durationContainerWidth"]}`}
    >
      <span className={` ${styles["durationBox--durationTimerWidth"]}`}>
        {duration}
      </span>
    </div>
  );
};

const CountDownTimer = ({ initialMinutes = 0 }: { initialMinutes: number }) => {
  const {
    time: countDownTime,
    start: startCountDown,
    stop: stopCountDown,
    reset: resetCountDown,
  } = useCountDown(0);
  useEffect(() => {
    resetCountDown(initialMinutes);
    startCountDown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <span className="text-sm">{countDownTime}</span>;
};
const CountUpTimer = () => {
  const {
    time: countUpTime,
    start: startCountUp,
    stop: stopCountUp,
    reset: resetCountUp,
  } = useCountUp();
  useEffect(() => {
    startCountUp();
  }, [startCountUp]);

  return <span className="text-sm">{countUpTime}</span>;
};
