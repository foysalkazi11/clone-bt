"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useUser } from "context/Auth.context";
import useCallNotification from "context/Notification/useCallNotification";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { playRingtone } from "utils/ui/playNotification";
import {
  directCallDefaultData,
  DirectCallState,
  useMeetupContext,
} from "context/Meetup.context";
import { useMeetup } from "@av-meetup-react/contexts";
import MeetupCallCard, {
  DirectCallActionButtons,
  DirectCallProps,
  FeedbackText,
  FeedbackTextProps,
} from "./MeetupCallCard.component";
import { useDirectCallNotifications } from "@av-meetup-react/hooks";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import {
  faCirclePause,
  faEllipsisVertical,
  faInfoCircle,
  faMicrophone,
  faPause,
  faPhone,
  faRectangleXmark,
  faTimes,
  faUserPlus,
  faWebcam,
} from "@fortawesome/pro-light-svg-icons";
import { useBanner } from "context/Banner.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ReactDOM from "react-dom";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import styles from "./MeetupDirectCall.module.scss";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const MeetupDirectCall = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);
  const { actions, service } = useMeetup();
  
  // const [ringtone, setRingtone] = useState<HTMLAudioElement>(
  //   new Audio(`/assets/audio/call.mp3`),
  // );
  // const [calling, setCalling] = useState<ICall | null>(null);
  const { addBanner, removeBanner } = useBanner();
  const [loading, setLoading] = useState(false);    
  const queryParams = useSearchParams();
  const { space, room, meetup: meetupId } = useParams();

  const [joining, setJoining] = React.useState(false);
  const { meetupDirectCall } = useMeetupContext();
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
    },
    setDirectCallState,
  } = meetupDirectCall;
  const {
    sendMessage,
    subscribe,
    initiate,
    accept,
    reject,
    end,
    hold,
    joinSoon,joincall,
  } = useDirectCallNotifications({
    callbacks: {
      onMeetInitiated: (data) => {
        console.log("onMeetInitiated", data);
        if (ringtone && !callerData) {
          playRingtone(ringtone, 5000, () => {
            console.log(joining);
            // If joining, we don't want the modal to be hidden
            // if (!joining) setCalling(null);
          });
        }
        setDirectCallState((pre) => ({
          ...pre,
          userSide: callerData?.userId ? "Caller" : "Receiver",
          show: true,
          currentStatus: DirectCallEventEnum.Initiated,
          receiverData: {
            ...pre?.receiverData,
            userId: data.receiver.userId,
            ...data?.receiver,
          },
          callerData: {
            ...pre?.callerData,
            userId: data.caller.userId,
            ...data?.caller,
          },
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
      },
      onMeetAccepted: async (data) => {
        console.log("[Caller] Received accepted event:", data);

        setDirectCallState((pre) => ({
          ...pre,
          callViewType: "Banner",
          currentStatus: DirectCallEventEnum.Accepted,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
        try {
          const meetupInfo = await service?.getMeetup(data?.callId);
          console.log("meetup Info =====",meetupInfo);
          if (meetupInfo) {
            setDirectCallState((pre) => ({
              ...pre,
              meetInfo: { ...meetupInfo },
            }));
          }
        } catch (error) {
          console.log(error);
        }
        try {
          const joinmeetup = await actions.joinMeetup(
            (data?.callId) || "",
            (space as string) || "",
          );
          console.log("meetup joined =====",joinmeetup);
          // await actions.enableMicrophone?.();

          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const audioTrack = stream.getAudioTracks()[0];
          
          console.log("🎙️ Audio Track:", audioTrack);
          console.log("Enabled:", audioTrack.enabled); 
          console.log("Muted:", audioTrack.muted); 

          if (joinmeetup) {
            setDirectCallState((pre) => ({
              audio: true,
              ...pre,
              joinmeetup: { ...joinmeetup },
            }));
          }
        } catch (error) {
          console.log(error);
        }
     },
      
      onMeetRejected: (data) => {
        console.log("onMeetRejected", data);
        setDirectCallState((pre) => ({
          ...pre,
          currentStatus: DirectCallEventEnum.Rejected,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
        setTimeout(() => {
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        }, 5000);
      },
      onMeetJoinSoon: (data) => {
        console.log("onMeetJoinSoon", data);
        setDirectCallState((pre) => ({
          ...pre,
          callViewType: "Banner",
          currentStatus: DirectCallEventEnum.JoinSoon,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
          joiningSoonDelayMinutes: data?.delayMinutes,
        }));
      },
      onMeetEnded: (data) => {
        console.log("onMeetEnded", data);

        setDirectCallState((pre) => ({
          ...pre,
          ...directCallDefaultData,
        }));
      },

      onMeetJoined: (data) => {
        console.log("onMeetJoined", data);
      },
      onMeetOnHold: (data) => {
        console.log("onMeetOnHold", data);
        setDirectCallState((pre) => ({
          ...pre,
          callViewType: "Banner",
          currentStatus: DirectCallEventEnum.OnHold,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
      },
      onMeetResumeRequired: (data) => {
        console.log("onMeetResumeRequired", data);
        setDirectCallState((pre) => ({
          ...pre,
          currentStatus: DirectCallEventEnum.Resumed,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
      },
    },
  });

  const clearLoader = () => {
    setLoading(false);
    setJoining(false);
  };

  const endRingtone = useCallback(() => {
    if (ringtone) {
      ringtone.pause();
      ringtone.currentTime = 0;
    }
  }, [ringtone]);

  const onJoining = () => {
    setJoining(true);
    endRingtone();
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRingtone(new Audio(`/assets/audio/call.mp3`));
    }
    // addBanner({
    //   variant: "warning",
    //   id: "push-notification",
    //   title: "Push Notification",
    //   description: "Please allow push notification to receive notifications",
    //   actions: [
    //     {
    //       label: "Allow",
    //       handler: () => {
    //         Notification.requestPermission().then(() => {
    //           removeBanner("push-notification");
    //         });
    //       },
    //     },
    //   ],
    // });
    //setCalling(dummyCall);
  }, []);

  const feedBackText = React.useMemo(() => {
    let feedback: FeedbackTextProps = { notificationType: "", text: "" };
    switch (currentStatus) {
      case DirectCallEventEnum.Ended:
        feedback = { notificationType: "Reject", text: "No ANSWER" };
        break;
      case DirectCallEventEnum.Rejected:
        feedback = { notificationType: "Reject", text: "DECLINE" };
        break;
      case DirectCallEventEnum.JoinSoon:
        feedback = {
          notificationType: "joining soon",
          text: `JOINING SOON ${joiningSoonDelayMinutes} MIN`,
        };
        break;
      case DirectCallEventEnum.OnHold:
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

  const onDecline = useCallback(() => {
    reject({
      callId: currentFeedbackData?.callId,
      callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
      receiverId: receiverData?.userId || currentFeedbackData?.receiver?.userId,
    });
    setDirectCallState((pre) => ({
      ...pre,
      ...directCallDefaultData,
    }));
    endRingtone();
  }, [
    callerData?.userId,
    currentFeedbackData?.callId,
    currentFeedbackData?.caller?.userId,
    currentFeedbackData?.receiver?.userId,
    endRingtone,
    receiverData?.userId,
    reject,
    setDirectCallState,
  ]);

  const directCallProps: DirectCallProps = useMemo(() => {
    return {
      feedBackText: <FeedbackText {...feedBackText} />,
      startRingTone: userSide === "Caller" ? false : true,
      show: show,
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
        userSide === "Caller"
          ? "You are voice calling"
          : "is Voice calling you",
      onJoin:
        userSide === "Caller"
          ? () => {joincall({ callId: currentFeedbackData?.callId,
            callerId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          })}
          : () => {
              accept({
                callId: currentFeedbackData?.callId,
                callerId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
                receiverId:
                  receiverData?.userId || currentFeedbackData?.receiver?.userId,
              }); 
              console.log("onjoin------------");
              endRingtone();
            },
      onReject: userSide === "Caller" ? () => {} : onDecline,
      onJoiningSoon:
        userSide === "Caller"
          ? () => {}
          : (delayMinutes: number) => {
              joinSoon({
                callId: currentFeedbackData?.callId,
                userId: currentFeedbackData?.receiverId || receiverData?.userId,
                delayMinutes,
              });
              endRingtone();
            },
      onHangup:
        userSide === "Caller"
          ? () => {
              end({
                callId: currentFeedbackData?.callId,
                callerId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
                receiverId:
                  receiverData?.userId || currentFeedbackData?.receiver?.userId,
              });
              setDirectCallState((pre) => ({
                ...pre,
                ...directCallDefaultData,
              }));
            }
          : () => {},
      onWait:
        userSide === "Caller"
          ? () => {
              hold({
                callId: currentFeedbackData?.callId,
                userId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
              });
            }
          : () => {},
      onMessage:
        userSide === "Caller"
          ? () => {
              sendMessage("Message");
            }
          : () => {},
      isInAlreadyMeetup: false,
      indicatorIcon: faPhone,
    };
  }, [
    feedBackText,
    userSide,
    show,
    receiverData?.userId,
    receiverData?._id,
    receiverData?.displayName,
    callerData?.userId,
    callerData?._id,
    callerData?.displayName,
    onDecline,
    accept,
    joincall,
    currentFeedbackData?.callId,
    currentFeedbackData?.caller?.userId,
    currentFeedbackData?.receiver?.userId,
    currentFeedbackData?.receiverId,
    endRingtone,
    joinSoon,
    end,
    setDirectCallState,
    hold,
    sendMessage,
  ]);

  const bannerInfo = useMemo(() => {
    let info = {
      title: "",
      description: "",
    };
    switch (currentStatus) {
      case DirectCallEventEnum.Accepted:
        if (userSide === "Caller") {
          info = {
            title: `You are on a call with ${receiverData?.displayName}`,
            description: "Call action within timmer menu",
          };
        } else {
          info = {
            title: `You are on a call with ${callerData?.displayName}`,
            description: "Call is Active",
          };
        }
        break;
      case DirectCallEventEnum.OnHold:
        if (userSide === "Caller") {
          info = {
            title: `You called ${receiverData?.displayName}`,
            description: "Call is hold for some time",
          };
        } else {
          info = {
            title: `You Received a call from ${callerData?.displayName}`,
            description: "Call is hold for some time",
          };
        }
        break;
      case DirectCallEventEnum.JoinSoon:
        if (userSide === "Caller") {
          info = {
            title: `You called ${receiverData?.displayName}`,
            description: `He/She will be joining the call in ${joiningSoonDelayMinutes} minutes`,
          };
        } else {
          info = {
            title: `You Received a call from ${callerData?.displayName}`,
            description: `You will be joining the call in ${joiningSoonDelayMinutes} minutes`,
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
    joiningSoonDelayMinutes,
    receiverData?.displayName,
    userSide,
  ]);

  if (callViewType === "Banner") {
    return (
      <DCBannerPortal
        directCallData={meetupDirectCall?.state}
        directCallProps={directCallProps}
        // removeBanner={(id) => onDecline()}
        banners={[
          {
            icon: faPhone,
            variant: currentStatus || DirectCallEventEnum.Initiated,
            id: currentStatus?.toString() || "default-banner",
            // title: "Push Notification",
            // description:
            //   "Please allow push notification to receive notifications",
            actions: [],
            onAction: onDecline,
            ...bannerInfo,
          },
        ]}
      />
    );
  }

  return <MeetupCallCard {...directCallProps} />;
};

export default MeetupDirectCall;

type TBanner = {
  id: string;
  title: string;
  description: string;
  icon?: TFontawesomeIcon;
  variant: DirectCallEventEnum;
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
  directCallData: DirectCallState;
  directCallProps: DirectCallProps;
}
const DCBannerPortal: React.FC<BannerProps> = (bannerProps) => {
  const [mounted, setMounted] = React.useState(false);
  // const removeBanner = (id: string) => {
  //   setBanners(banners.filter((banner) => banner.id !== id));
  // };

  React.useEffect(() => setMounted(true), []);
  return mounted
    ? ReactDOM.createPortal(
        <Banner {...bannerProps} />,
        document?.getElementById("banner-portal")!,
      )
    : null;
};

const Banner = (props: BannerProps) => {
  const { banners, directCallData, directCallProps } = props;
  const router = useRouter();

  const actions = (bannerVariant: DirectCallEventEnum) => {
    let jsx: React.ReactNode = null;
    switch (bannerVariant) {
      case DirectCallEventEnum.Accepted:
        const timeStamp = directCallData?.meetInfo?.session?.startedAt;

        jsx = (
          <MeetupDurationWithMenu
            startTime={timeStamp ? timeStamp.toString() : Date.now().toString()}
            endCall={directCallProps?.onReject}
          />
        );
        break;
      case DirectCallEventEnum.OnHold || DirectCallEventEnum.JoinSoon:
        jsx = (
          <div className="border border-[var(--border)] border-solid w-auto max-w-[190px]">
            <DirectCallActionButtons
              {...directCallProps}
              showActionBtnLabel={false}
            />
          </div>
        );
        break;

      default:
        break;
    }

    return jsx;
  };
  return (
    <ul>
      {banners.map((banner) => (
        <li key={banner.id} className="banner">
          <div className="banner__main">
            <Icon
              icon={banner?.icon || faInfoCircle}
              size={30}
              className="banner__icon ml-5"
            />
            <div className="banner__content">
              <h3>{banner.title}</h3>
              <p>{banner.description}</p>
            </div>
            <div className="banner__actions">
              {actions(banner?.variant)}
              {/* {banner.actions?.map((action) => (
                <button
                  key={action.label}
                  className="banner__action"
                  onClick={() =>
                    typeof action.handler === "string"
                      ? router.push(action.handler)
                      : action.handler()
                  }
                >
                  {action.label}
                </button>
              ))} */}
              <button
                title="button"
                className="ml-5"
                onClick={() => banner?.onClose && banner?.onClose(banner.id)}
              >
                <Icon icon={faTimes} size={20} color="grey" />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

type MeetupDurationWithMenuProps = {
  startTime: string;
  endCall?: () => void;
};
const MeetupDurationWithMenu = ({
  startTime,
  endCall = () => {},
}: MeetupDurationWithMenuProps) => {
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(new Date(Number(startTime) || Date.now()));

  const timerMenu: TMenu[] = React.useMemo(() => {
    const menu = [
      {
        title: "Switch to Video",
        icon: faWebcam,
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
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
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
      },
      {
        title: "Mute",
        icon: faMicrophone,
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
      },
      {
        title: "End Call",
        icon: faRectangleXmark,
        // isSelected: "TIMER" === meetupTimer,
        handler: endCall,
      },
    ];
    return menu;
  }, [endCall]);

  return (
    <div
      className={`${styles.durationBox} ${styles["durationBox--durationContainerWidth"]}`}
    >
      <span className={` ${styles["durationBox--durationTimerWidth"]}`}>
        {duration}
      </span>

      <Menu items={timerMenu} placement="bottom-end">
        <IconButton size={24} variant="primary" icon={faEllipsisVertical} />
      </Menu>
    </div>
  );
};
