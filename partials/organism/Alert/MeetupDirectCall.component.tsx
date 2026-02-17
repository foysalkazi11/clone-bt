"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { playRingtone } from "utils/ui/playNotification";
import {
  directCallDefaultData,
  DirectCallState,
  useMeetupContext,
} from "context/Meetup.context";
import { useMeetup, useMeetupParticipant } from "@av-meetup-react/contexts";
import MeetupCallCard, {
  ActionButton,
  FeedbackText,
  FeedbackTextProps,
  MeetupCallCardProps,
} from "./MeetupCallCard.component";
import { useDirectCallNotifications } from "@av-meetup-react/hooks";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import {
  faCirclePause,
  faEllipsisVertical,
  faInfoCircle,
  faMicrophone,
  faMicrophoneSlash,
  faPhone,
  faTimes,
  faUserPlus,
  faUsers,
  faWebcam,
} from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import { parseMeetupStartTime } from "utils/date/parseMeetupStartTime";
import styles from "./MeetupDirectCall.module.scss";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import useStartConversation, {
  useCreateChatId,
} from "hooks/api/direct-message/useStartConversation";
import useCountUp from "hooks/utils/useCountUp";
import useCountDown from "hooks/utils/useCountDown";
import {
  faCirclePhoneHangup,
  faDesktop,
  faEnvelope,
  faPause,
  faPhone as faPhoneSolid,
  faPhoneHangup,
  faPlay,
  faRectangleXmark,
} from "@fortawesome/pro-solid-svg-icons";
import { faStopwatch } from "@fortawesome/pro-regular-svg-icons";
import MeetupTimerDuration, {
  TMeetupTimer,
} from "@atomic/ui/meetup/meetupDuration/MeetupTimerDuration.component";
import useLocalStorage from "hooks/utils/useLocalStorage";
import withMeetupParticipantProvider from "@atomic/hoc/meetup/withMeetupParticipantProvider";
import useJoinMeetup from "../../../app/[tenant]/[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { usePanel } from "context/Panel.context";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Button from "@atomic/ui/button/default/Button.component";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import useDebounce from "hooks/useDebounce";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import Modal from "@atomic/molecules/Modal/Modal.component";

const MeetupDirectCall = () => {
  const router = useRouter();
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);
  const [callerRingtone, setCallerRingtone] = useState<HTMLAudioElement | null>(
    null,
  );
  const { state, actions, service } = useMeetup();
  const { updateUserMeetupStatus } = useMeetupContext();
  const navigate = useNavigation();
  const { space, tenant, meetup } = useParams();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const { meetupDirectCall } = useMeetupContext();
  const navigation = useNavigation();
  const handleCreateChatId = useCreateChatId();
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
    setDirectCallState,
  } = meetupDirectCall;
  const { handleLeaveMeetup, handleEndMeetupForAll } = useJoinMeetup(
    currentFeedbackData?.callId,
  );
  const {
    sendMessage,
    subscribe,
    initiate,
    accept,
    reject,
    end,
    hold,
    joinSoon,
    joinCall,
    CallNavigateToVideo,
    hangup,
  } = useDirectCallNotifications({
    callbacks: {
      onMeetInitiated: (data) => {
        console.log("onMeetInitiated", data);
        if (ringtone && !callerData) {
          playRingtone(ringtone, 5000, () => {});
        }
        if (callerRingtone && callerData) {
          playRingtone(callerRingtone, 5000, () => {});
        }
        setDirectCallState((pre) => ({
          ...pre,
          userSide: callerData?.userId ? "Caller" : "Receiver",
          show: true,
          actionButDisable: false,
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
        console.log("onMeetAccepted", data);
        endRingtone();
        setDirectCallState((pre) => ({
          ...pre,
          callViewType: "Banner",
          currentStatus: DirectCallEventEnum.Accepted,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
        try {
          // Only call joinMeetup if we have a valid callId
          if (!data?.callId) {
            throw new Error("Call ID is required to join meetup");
          }

          const joinmeetup = await actions.joinMeetup(
            data.callId,
            (space as string) || "",
            { audio: true },
          );

          const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
          });
          const audioTrack = stream.getAudioTracks()[0];

          if (joinmeetup) {
            setDirectCallState((pre) => ({
              audio: true,
              ...pre,
              joinmeetup: { ...joinmeetup },
            }));
          }
          const meetupInfo = await service?.getMeetup(data?.callId);
          if (meetupInfo) {
            setDirectCallState((pre) => ({
              ...pre,
              meetInfo: { ...meetupInfo },
            }));
            updateUserMeetupStatus({ isPreviewed: true, isJoined: true });
          }
        } catch (error) {
          console.log(error);
        }
      },

      onMeetRejected: async (data) => {
        endRingtone();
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
        }, 3000);
        // try {
        //     await reject({
        //       callId: currentFeedbackData?.callId,
        //       callerId:
        //         callerData?.userId || currentFeedbackData?.caller?.userId,
        //       receiverId:
        //         receiverData?.userId || currentFeedbackData?.receiver?.userId,
        //     });
        // } catch (error) {
        //   console.log(error);

        // }
      },
      onMeetNotAnswered: (data) => {
        endRingtone();
        console.log("onMeetNotAnswered", data);
        setDirectCallState((pre) => ({
          ...pre,
          currentStatus: DirectCallEventEnum.NotAnswered,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
        setTimeout(() => {
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        }, 3000);
      },
      onMeetJoinSoon: (data) => {
        endRingtone();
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
      onCallNavigateToVideo: (data) => {
        console.log("onMeetCallNavigateToVideo", data);
        setDirectCallState((pre) => ({
          ...pre,
          callViewType: "Banner",
          currentStatus: DirectCallEventEnum.CallNavigateToVideo,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));

        // const streamRoute = navigate.toSpace({
        //   page: routes.library.meetups,
        //   extension: [currentFeedbackData.callId, "stream"],
        //   keepContext: true,
        // });
        // routerObject.push(streamRoute);
        switchToVideo();
      },
      onMeetEnded: async (data) => {
        try {
          endRingtone();
          console.log("onMeetEnded", data);
          await handleLeaveMeetup();
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onMeetHangup: (data) => {
        console.log("onMeetHangup", data);
        endRingtone();
        setDirectCallState((pre) => ({
          ...pre,
          ...directCallDefaultData,
        }));
      },

      onMeetJoined: (data) => {
        endRingtone();
        console.log("onMeetJoined", data);
      },
      onMeetOnHold: (data) => {
        endRingtone();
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
        if (userSide === "Receiver") {
          if (ringtone) {
            playRingtone(ringtone, 5000, () => {});
          }
        }
        if (userSide === "Caller") {
          if (callerRingtone) {
            playRingtone(callerRingtone, 5000, () => {});
          }
        }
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
      case DirectCallEventEnum.NotAnswered:
        feedback = { notificationType: "Reject", text: "NO ANSWER" };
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
  const switchToVideoRef = React.useRef(false);

  const switchToVideo = React.useCallback(async () => {
    const meetupId = currentFeedbackData?.callId;
    // console.log({ meetupId, switchToVideoRef: switchToVideoRef.current });

    if (!meetupId) return;
    if (switchToVideoRef.current) return;
    try {
      switchToVideoRef.current = true;
      await actions.disableCamera();
      await actions.disableMicrophone();
      const meetupInfo = await service?.getMeetup(meetupId);

      let participantIds: string[] =
        meetupInfo?.session?.participants?.map(
          (participant) => participant?.userId || "",
        ) || [];

      // let participantIds: string[] =
      //   state?.remoteParticipant?.map((participant) =>
      //     participant?.metadata
      //       ? JSON.parse(participant.metadata)?.userId || ""
      //       : "",
      //   ) || [].filter((p) => Boolean(p));

      const chatId = await handleCreateChatId(
        participantIds?.length
          ? participantIds
          : [callerData?.userId || "", receiverData?.userId || ""],
      );
      router.push(
        navigation.toSpace({
          // space: "home",
          page: routes.library.meetups,
          extension: [meetupId, "stream"],
          queryParams: { chatId: chatId?.createNewChat || "" },
        }),
      );
      // router.push(
      //   navigation.toSpace({
      //     space: "home",
      //     page: routes.library.messages,
      //     extension: [chatId?.createNewChat || "", "conversation", "mirror"],
      //     queryParams: {
      //       meetup: meetupId || "",
      //     },
      //   }),
      // );
      // if (isMd) openPanel("right");

      meetupDirectCall?.setDirectCallState((pre) => ({
        ...pre,
        ...directCallDefaultData,
      }));
      // handleLeaveMeetup();
    } catch (error) {
      console.log(error);
    }
  }, [
    currentFeedbackData?.callId,
    actions,
    service,
    handleCreateChatId,
    callerData?.userId,
    receiverData?.userId,
    router,
    navigation,
    meetupDirectCall,
  ]);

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
        userSide === "Caller"
          ? "You are voice calling"
          : "is Voice calling you",
      onJoin:
        userSide === "Caller"
          ? async () => {
              endRingtone();
              await joinCall({
                callId: currentFeedbackData?.callId,
                callerId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
                receiverId:
                  receiverData?.userId || currentFeedbackData?.receiver?.userId,
              });
            }
          : async () => {
              endRingtone();
              await accept({
                callId: currentFeedbackData?.callId,
                callerId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
                receiverId:
                  receiverData?.userId || currentFeedbackData?.receiver?.userId,
              });
            },
      onReject: async () => {
        endRingtone();
        try {
          await reject({
            callId: currentFeedbackData?.callId,
            callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onJoiningSoon: async (delayMinutes: number) => {
        try {
          endRingtone();
          await joinSoon({
            callId: currentFeedbackData?.callId,
            userId: currentFeedbackData?.receiverId || receiverData?.userId,
            delayMinutes,
          });
        } catch (error) {
          console.log(error);
        }
      },

      onCallNavigateToVideo: async () => {
        try {
          await CallNavigateToVideo({
            callId: currentFeedbackData?.callId,
            otherUserId:
              currentFeedbackData?.receiverId || receiverData?.userId,
            userId: currentFeedbackData?.callerId || callerData?.userId,
          });
          // await switchToVideo();
        } catch (error) {
          console.log(error);
        }
      },

      onHangup: async () => {
        endRingtone();
        try {
          await hangup({
            callId: currentFeedbackData?.callId,
            callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onLeaveMeeting: async () => {
        endRingtone();
        try {
          // await end({
          //   callId: currentFeedbackData?.callId,
          //   callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
          //   receiverId:
          //     receiverData?.userId || currentFeedbackData?.receiver?.userId,
          // });

          await handleLeaveMeetup();

          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onLeaveMeetingForAll: async () => {
        endRingtone();
        try {
          await end({
            callId: currentFeedbackData?.callId,
            callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          await handleEndMeetupForAll();

          // handleUpdateMeetStatus({
          //   createEditMeetStream: { meetStatus: MeetStatusEnum.Closed },
          //   editId: (currentFeedbackData?.callId as string) || "",
          // });

          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {}
      },

      onWait: async () => {
        endRingtone();
        await hold({
          callId: currentFeedbackData?.callId,
          userId: callerData?.userId || currentFeedbackData?.caller?.userId,
          otherUserId:
            receiverData?.userId || currentFeedbackData?.receiver?.userId,
        });
      },

      onMessage: async () => {
        try {
          endRingtone();
          await reject({
            callId: currentFeedbackData?.callId,
            callerId: callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          if (userSide === "Caller") {
            startConversation([
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
            ]);
          }
          if (userSide === "Receiver") {
            startConversation([
              callerData?.userId || currentFeedbackData?.caller?.userId,
            ]);
          }
          setDirectCallState((pre) => ({
            ...pre,
            ...directCallDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
        // sendMessage("Message");
      },
      switchToVideo,

      isInAlreadyMeetup: false,
      indicatorIcon: faPhone,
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
    switchToVideo,
    endRingtone,
    joinCall,
    currentFeedbackData?.callId,
    currentFeedbackData?.caller?.userId,
    currentFeedbackData?.receiver?.userId,
    currentFeedbackData?.receiverId,
    currentFeedbackData?.callerId,
    accept,
    reject,
    setDirectCallState,
    joinSoon,
    CallNavigateToVideo,
    hangup,
    handleLeaveMeetup,
    end,
    handleEndMeetupForAll,
    hold,
    startConversation,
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
            description: "Call action within timer menu",
          };
        } else {
          info = {
            title: `You are on a call with ${callerData?.displayName}`,
            description: "Call is Active",
          };
        }
        break;
      case DirectCallEventEnum.Resumed:
        if (userSide === "Caller") {
          info = {
            title: `You are on a call with ${receiverData?.displayName}`,
            description: "Call is Active",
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

  if (!show) return null;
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
            onAction: directCallProps?.onLeaveMeeting,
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
  const { state, actions, service } = useMeetup();
  const { state: participantState } = useMeetupParticipant();
  const [showAddParticipantForm, setShowAddParticipantForm] = useState(false);

  const timerMenu: TMenu[] = React.useMemo(() => {
    const menu = [
      {
        title: "Switch to Video",
        icon: faWebcam,
        // isSelected: "TIMER" === meetupTimer,
        handler: async () =>
          directCallProps?.switchToVideo && directCallProps?.switchToVideo(),
      },
      {
        title: "Screen Share",
        icon: faDesktop,
        isSelected: state.isScreenShared,
        handler: async () => {
          if (state.isScreenShared) {
            actions.stopScreenShare();
          } else {
            await actions.startScreenShare();
            await directCallProps.onCallNavigateToVideo();
          }
        },
      },

      {
        title: "Add User",
        icon: faUserPlus,
        // isSelected: "TIMER" === meetupTimer,
        handler: () => setShowAddParticipantForm((pre) => !pre),
      },
      {
        title: "Pause",
        icon: faCirclePause,
        handler: () =>
          participantState.isPaused ? actions.resume() : actions.pause(true),
        isSelected: participantState.isPaused,
      },
      {
        title: "Mute",
        // isSelected: "TIMER" === meetupTimer,
        // handler: () => setMeetupTimer("TIMER"),
        icon: state.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash,
        isSelected: !state.isMicrophoneEnabled,
        handler: () => {
          return state.isMicrophoneEnabled
            ? actions.disableMicrophone()
            : actions.enableMicrophone();
        },
      },
      {
        title: "Leave Call",
        icon: faCirclePhoneHangup,
        // isSelected: "TIMER" === meetupTimer,
        handler: directCallProps?.onLeaveMeeting,
        iconColor: "#EF4444",
      },
      ...(participantState.userInfo?.permissions?.canCloseMeetForAll
        ? [
            {
              title: "End For All",
              icon: faRectangleXmark,
              // isSelected: "TIMER" === meetupTimer,
              handler: directCallProps?.onLeaveMeetingForAll,
              iconColor: "#EF4444",
            },
          ]
        : []),
    ];
    return menu;
  }, [
    state.isScreenShared,
    state.isMicrophoneEnabled,
    participantState.isPaused,
    participantState.userInfo?.permissions?.canCloseMeetForAll,
    directCallProps,
    actions,
  ]);

  // Extract action rendering to a memoized function
  const renderActions = React.useCallback(
    (banner: TBanner) => {
      if (!banner?.variant) return null;

      switch (banner.variant) {
        case DirectCallEventEnum.Accepted:
          // const timeStamp = directCallData?.meetInfo?.session?.startedAt;
          return (
            <div className="flex items-center gap-4">
              {directCallData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={participantState.isPaused ? faPlay : faPause}
                    color="#EAB308"
                    onClick={() =>
                      participantState.isPaused
                        ? actions.resume()
                        : actions.pause(true)
                    }
                    tooltipContent="Hold"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onLeaveMeeting}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faPause}
                    color="#EAB308"
                    onClick={() =>
                      participantState.isPaused
                        ? actions.resume()
                        : actions.pause(true)
                    }
                    tooltipContent="Hold"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onLeaveMeeting}
                    tooltipContent="Hangup"
                  />
                </>
              )}
            </div>
          );

        case DirectCallEventEnum.JoinSoon:
          return (
            <div className="flex items-center gap-4">
              {directCallData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directCallProps?.onMessage}
                    tooltipContent="Message"
                  />
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directCallProps?.onJoin}
                    tooltipContent="Answer"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directCallProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onHangup}
                    tooltipContent="Hangup"
                  />
                </>
              )}
              {/* <DirectCallActionButtons
                {...directCallProps}
                showActionBtnLabel={false}
                className="bg-[var(--color-warning-light)]"
              /> */}
            </div>
          );

        case DirectCallEventEnum.OnHold:
          return (
            <div className="flex items-center gap-4">
              {directCallData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directCallProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directCallProps?.onJoin}
                    tooltipContent="Answer"
                  />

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
        case DirectCallEventEnum.Resumed:
          return (
            <div className="flex items-center gap-4">
              {directCallData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directCallProps?.onJoin}
                    tooltipContent="Answer"
                  />

                  <Menu
                    items={[
                      {
                        title: "2 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directCallProps?.onJoiningSoon &&
                          directCallProps?.onJoiningSoon(2),
                      },
                      {
                        title: "5 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directCallProps?.onJoiningSoon &&
                          directCallProps?.onJoiningSoon(5),
                      },
                      {
                        title: "10 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directCallProps?.onJoiningSoon &&
                          directCallProps?.onJoiningSoon(10),
                      },
                      {
                        title: "15 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directCallProps?.onJoiningSoon &&
                          directCallProps?.onJoiningSoon(15),
                      },
                    ]}
                  >
                    <ActionButton
                      icon={faPause}
                      color="#EAB308"
                      // onClick={onJoiningSoon}
                      tooltipContent="Join Soon"
                    />
                  </Menu>

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directCallProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directCallProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPause}
                    color="#EAB308"
                    onClick={directCallProps?.onWait}
                    tooltipContent="Wait"
                  />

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
    [
      actions,
      directCallData?.userSide,
      directCallProps,
      participantState.isPaused,
    ],
  );
  const timeStamp = React.useMemo(
    () => directCallData?.meetInfo?.session?.startedAt,
    [directCallData?.meetInfo?.session?.startedAt],
  );
  // top-[var(--header)] md:top-0 w-full  lg:w-1/2 lg:translate-x-1/2
  return (
    <>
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
                    className="banner__icon ml-2 md:ml-4"
                  />
                  <div className={`banner__content hidden lg:block`}>
                    <h3>{banner.title}</h3>
                    <p>{banner.description}</p>
                  </div>
                </div>

                <div className="banner__actions">{renderActions(banner)}</div>
              </div>

              <div className="flex items-center gap-6">
                {directCallData?.currentStatus ===
                  DirectCallEventEnum.Accepted && (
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
                  DirectCallEventEnum.JoinSoon && (
                  <CountDownTimer
                    initialMinutes={
                      directCallData?.joiningSoonDelayMinutes || 5
                    }
                  />
                )}
                {directCallData?.currentStatus ===
                  DirectCallEventEnum.OnHold && <CountUpTimer />}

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
      <AddParticipant
        showAddParticipantForm={showAddParticipantForm}
        setShowAddParticipantForm={setShowAddParticipantForm}
      />
    </>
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
  const stableStartTime = React.useRef(parseMeetupStartTime(startTime));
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

type AddParticipantProps = {
  showAddParticipantForm: boolean;
  setShowAddParticipantForm: React.Dispatch<React.SetStateAction<boolean>>;
};

const AddParticipant = ({
  setShowAddParticipantForm,
  showAddParticipantForm,
}: AddParticipantProps) => {
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  const { data } = useToGetMentionList(debounceValue, true);
  const [message, setMessage] = useState("");
  const addNewParticipant = async () => {};

  const hideModal = () => {
    setShowAddParticipantForm(false);
  };
  return (
    <Modal
      width={"37.5000rem"}
      close={false}
      show={showAddParticipantForm}
      hideModal={hideModal}
    >
      <div className="p-6 ">
        <div className="flex items-center justify-between mb-7">
          <h3 className={"flex items-center"}>
            <Icon icon={faUsers} size={24} className="mr-2" color="primary" />
            Invite Participant
          </h3>

          <IconButton
            size={24}
            iconSize={16}
            variant="gray"
            iconColor="gray"
            //className={styles.shelf__close}
            icon={faTimes}
            onClick={hideModal}
          />
        </div>
        <div className={"flex flex-col gap-4"}>
          <SearchParticipantWithCheckbox
            selectedUsers={selectedUsers}
            setSelectedUsers={setSelectedUsers}
            //showIncludeMe
            inputLabel="Add Participants"
            tagAndInputInSameRow
            users={data?.getUserMentionList}
            inputValue={inputValue}
            setInputValue={setInputValue}
            canEnterUserWithoutLists
          />
          <Textarea
            value={message}
            label="Message"
            name="message"
            onChange={(e) => setMessage(e?.target?.value)}
          />

          <fieldset className=" flex justify-center mt-5">
            <Button
              type="button"
              align="center"
              variant="contained"
              color="secondary"
              butSize="lg"
              disabled={loading}
              onClick={addNewParticipant}
            >
              {loading ? <Spinner variant="white" /> : "Send Invitation"}
            </Button>
          </fieldset>
        </div>
      </div>
    </Modal>
  );
};
