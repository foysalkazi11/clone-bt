"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { playRingtone } from "utils/ui/playNotification";
import {
  useMeetupContext,
  directMeetDefaultData,
  DirectMeetState,
} from "context/Meetup.context";
import { useMeetup } from "@av-meetup-react/contexts";
import MeetupCallCard, {
  DirectCallActionButtons,
  MeetupCallCardProps,
  FeedbackText,
  FeedbackTextProps,
  ActionButton,
} from "./MeetupCallCard.component";
import { useDmMeetNotifications } from "@av-meetup-react/hooks";

import {
  faCirclePause,
  faEllipsisVertical,
  faInfoCircle,
  faMicrophone,
  faMicrophoneSlash,
  faPhone,
  faRectangleXmark,
  faStopwatch,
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
import useStartConversation, {
  useCreateChatId,
} from "hooks/api/direct-message/useStartConversation";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import {
  faEnvelope,
  faPhoneHangup,
  faPhone as faPhoneSolid,
  faPause,
} from "@fortawesome/pro-solid-svg-icons";
import useCountDown from "hooks/utils/useCountDown";
import useCountUp from "hooks/utils/useCountUp";

const MeetupDirectMeet = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);
  const [callerRingtone, setCallerRingtone] = useState<HTMLAudioElement | null>(
    null,
  );
  const { actions, service } = useMeetup();
  const { space, room, meetup: meetupId } = useParams();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const { meetupDirectMeet } = useMeetupContext();
  const { startConversation, loading: startConversationLoading } =
    useStartConversation();
  const handleCreateChatId = useCreateChatId();
  const router = useRouter();
  const navigation = useNavigation();

  const redirectMirrorPage = (meetupId: string, chatId: string) => {
    router.push(
      navigation.toSpace({
        space: "home",
        page: routes.library.messages,
        extension: [chatId || "", "conversation", "mirror"],
        queryParams: {
          meetup: meetupId || "",
        },
      }),
    );

    setDirectMeetState((pre) => ({
      ...pre,
      ...directMeetDefaultData,
    }));
  };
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
    setDirectMeetState,
  } = meetupDirectMeet;
  const { subscribe, reject, hold, end, joinSoon, accept } =
    useDmMeetNotifications({
      callbacks: {
        onMeetInitiated: (data) => {
          console.log("onMeetInitiated", data);
          if (ringtone && !callerData) {
            playRingtone(ringtone, 5000, () => {});
          }
          if (callerRingtone && callerData) {
            playRingtone(callerRingtone, 5000, () => {});
          }

          setDirectMeetState((pre) => ({
            ...pre,
            userSide: callerData?.userId ? "Caller" : "Receiver",
            show: true,
            actionButDisable: false,
            currentStatus: DMMeetEventEnum.INITIATED,
            receiverData: {
              ...pre?.receiverData,
              userId: data.receiver.userId,
              ...data?.receiver,
            },
            callerData: {
              ...pre?.callerData,
              userId: data.initiator.userId,
              ...data?.initiator,
            },
            currentFeedbackData: pre?.currentFeedbackData
              ? { ...pre?.currentFeedbackData, ...data }
              : data,
          }));
        },

        onMeetAccepted: async (data) => {
          console.log("onMeetAccepted", data);
          endRingtone();

          setDirectMeetState((pre) => ({
            ...pre,
            // callViewType: "Banner",
            currentStatus: DMMeetEventEnum.ACCEPTED,
            currentFeedbackData: pre?.currentFeedbackData
              ? { ...pre?.currentFeedbackData, ...data }
              : data,
          }));
          if (currentFeedbackData?.chatId) {
            redirectMirrorPage(
              currentFeedbackData?.meetupId,
              currentFeedbackData?.chatId,
            );
          } else {
            const chatId = await handleCreateChatId([callerData?.userId || ""]);
            redirectMirrorPage(
              currentFeedbackData?.meetupId,
              chatId?.createNewChat || "",
            );
          }
        },

        onMeetRejected: (data) => {
          endRingtone();
          console.log("onMeetRejected", data);
          setDirectMeetState((pre) => ({
            ...pre,
            currentStatus: DMMeetEventEnum.REJECTED,
            currentFeedbackData: pre?.currentFeedbackData
              ? { ...pre?.currentFeedbackData, ...data }
              : data,
          }));
          setTimeout(() => {
            setDirectMeetState((pre) => ({
              ...pre,
              ...directMeetDefaultData,
            }));
          }, 3000);
        },

        // onMeetJoined: async (data) => {
        //   console.log("onMeetAccepted", data);
        //   endRingtone();

        //   // Prepare merged feedback data
        //   const mergedFeedbackData = currentFeedbackData
        //     ? { ...currentFeedbackData, ...data }
        //     : data;

        //   let chatId = mergedFeedbackData?.chatId;

        //   if (!chatId) {
        //     try {
        //       const chatResponse = await handleCreateChatId([callerData?.userId || ""]);
        //       chatId = chatResponse?.createNewChat || "";
        //     } catch (error) {
        //       console.error("Error creating chat ID:", error);
        //     }
        //   }

        //   // Redirect after resolving chatId
        //   if (mergedFeedbackData?.meetupId && chatId) {
        //     redirectMirrorPage(mergedFeedbackData.meetupId, chatId);
        //   }

        //   // Now set state synchronously
        //   setDirectMeetState((pre) => ({
        //     ...pre,
        //     currentStatus: DMMeetEventEnum.JOINED,
        //     currentFeedbackData: mergedFeedbackData,
        //   }));

        //   console.log("onMeetJoined", data);
        // },

        // onMeetNotAnswered: (data) => {
        //   endRingtone();
        //   console.log("onMeetNotAnswered", data);
        //   setDirectMeetState((pre) => ({
        //     ...pre,
        //     currentStatus: DMMeetEventEnum.NotAnswered,
        //     currentFeedbackData: pre?.currentFeedbackData
        //       ? { ...pre?.currentFeedbackData, ...data }
        //       : data,
        //   }));
        //   setTimeout(() => {
        //     setDirectMeetState((pre) => ({
        //       ...pre,
        //       ...directMeetDefaultData,
        //     }));
        //   }, 3000);
        // },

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
          setDirectMeetState((pre) => {
            const updatedState = {
              ...pre,
              currentStatus: DMMeetEventEnum.RESUMED,
              currentFeedbackData: pre?.currentFeedbackData
                ? { ...pre?.currentFeedbackData, ...data }
                : data,
            };
            return updatedState;
          });
        },
        onMeetNotAnswered: (data) => {
          console.log("onMeetNotAnswered", data);
          endRingtone();

          setDirectMeetState((pre) => {
            const updatedState = {
              ...pre,
              currentStatus: DMMeetEventEnum.NOT_ANSWERED,
              currentFeedbackData: pre?.currentFeedbackData
                ? { ...pre?.currentFeedbackData, ...data }
                : data,
            };
            return updatedState;
          });

          setTimeout(() => {
            setDirectMeetState((pre) => {
              return {
                ...pre,
                ...directMeetDefaultData,
              };
            });
          }, 3000);
        },

        onMeetJoinSoon: (data) => {
          endRingtone();
          console.log("onMeetJoinSoon", data);
          setDirectMeetState((pre) => ({
            ...pre,
            callViewType: "Banner",
            currentStatus: DMMeetEventEnum.JOIN_SOON,
            currentFeedbackData: pre?.currentFeedbackData
              ? { ...pre?.currentFeedbackData, ...data }
              : data,
            joiningSoonDelayMinutes: data?.delayMinutes,
          }));
        },
        onMeetEnded: async (data) => {
          endRingtone();
          console.log("onMeetEnded", data);
          await actions.leaveMeetup();
          await actions.disableCamera();
          await actions.disableMicrophone();
          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        },
        // onMeetHangup: (data) => {
        //   console.log("onMeetHangup", data);
        //   endRingtone();
        //   setDirectMeetState((pre) => ({
        //     ...pre,
        //     ...directMeetDefaultData,
        //   }));
        // },

        // onMeetJoined: (data) => {
        //   endRingtone();
        //   console.log("onMeetJoined", data);
        // },
        onMeetOnHold: (data) => {
          endRingtone();
          console.log("onMeetOnHold", data);
          setDirectMeetState((pre) => ({
            ...pre,
            callViewType: "Banner",
            currentStatus: DMMeetEventEnum.ON_HOLD,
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
      case DMMeetEventEnum.NOT_ANSWERED:
        feedback = { notificationType: "Reject", text: "NO ANSWER" };
        break;
      case DMMeetEventEnum.REJECTED:
        feedback = { notificationType: "Reject", text: "DECLINE" };
        break;
      case DMMeetEventEnum.JOIN_SOON:
        feedback = {
          notificationType: "joining soon",
          text: `JOINING SOON ${joiningSoonDelayMinutes} MIN`,
        };
        break;
      case DMMeetEventEnum.ON_HOLD:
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
        userSide === "Caller"
          ? "You are video calling"
          : "is Video calling you",
      onJoin: async () => {
        endRingtone();
        try {
          await accept({
            meetupId: currentFeedbackData?.meetupId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
        } catch (error) {
          console.log(error);
        }
      },

      onReject: async () => {
        endRingtone();
        try {
          await reject({
            meetupId: currentFeedbackData?.meetupId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onJoiningSoon: async (delayMinutes: number) => {
        endRingtone();
        try {
          await joinSoon({
            callId: currentFeedbackData?.meetupId,
            userId: receiverData?.userId || currentFeedbackData?.receiverId,
            delayMinutes,
          });
        } catch (error) {
          console.log(error);
        }
      },
      onHangup: async () => {
        endRingtone();
        try {
          await end({
            meetupId: currentFeedbackData?.meetupId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onLeaveMeeting: async () => {
        endRingtone();
        try {
          //  await end({
          //    callId: currentFeedbackData?.callId,
          //    callerId:
          //      callerData?.userId || currentFeedbackData?.caller?.userId,
          //    receiverId:
          //      receiverData?.userId || currentFeedbackData?.receiver?.userId,
          //  });

          await actions.leaveMeetup();
          await actions.disableCamera();
          await actions.disableMicrophone();

          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
      },
      onLeaveMeetingForAll: async () => {
        endRingtone();
        try {
          await end({
            meetupId: currentFeedbackData?.meetupId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
          });
          await actions.exitForAll(
            (currentFeedbackData?.meetupId as string) || "",
          );
          await actions.disableCamera();
          await actions.disableMicrophone();
          // handleUpdateMeetStatus({
          //   createEditMeetStream: { meetStatus: MeetStatusEnum.Closed },
          //   editId: (currentFeedbackData?.callId as string) || "",
          // });

          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        } catch (error) {}
      },

      onWait: async () => {
        endRingtone();
        try {
          await hold({
            meetupId: currentFeedbackData?.meetupId,
            receiverId:
              receiverData?.userId || currentFeedbackData?.receiver?.userId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
          });
        } catch (error) {
          console.log(error);
        }
      },

      onMessage: async () => {
        endRingtone();
        try {
          await reject({
            meetupId: currentFeedbackData?.meetupId,
            initiatorId:
              callerData?.userId || currentFeedbackData?.caller?.userId,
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
          setDirectMeetState((pre) => ({
            ...pre,
            ...directMeetDefaultData,
          }));
        } catch (error) {
          console.log(error);
        }
        // sendMessage("Message");
      },

      isInAlreadyMeetup: false,
      indicatorIcon: faWebcam,
    };
  }, [
    feedBackText,
    accept,
    userSide,
    show,
    receiverData,
    callerData?._id,
    callerData?.displayName,
    endRingtone,
    callerData?.userId,
    currentFeedbackData,
    reject,
    setDirectMeetState,
    joinSoon,
    end,
    actions,
    hold,
    startConversation,
    actionButDisable,
  ]);

  const bannerInfo = useMemo(() => {
    let info = {
      title: "",
      description: "",
    };
    switch (currentStatus) {
      case DMMeetEventEnum.JOINED:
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
      case DMMeetEventEnum.RESUMED:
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
      case DMMeetEventEnum.ON_HOLD:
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
      case DMMeetEventEnum.JOIN_SOON:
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
        directMeetData={meetupDirectMeet?.state}
        directMeetProps={directCallProps}
        // removeBanner={(id) => onDecline()}
        banners={[
          {
            icon: faPhone,
            variant: currentStatus || DMMeetEventEnum.INITIATED,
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

export default MeetupDirectMeet;

type TBanner = {
  id: string;
  title: string;
  description: string;
  icon?: TFontawesomeIcon;
  variant: DMMeetEventEnum;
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
  directMeetData: DirectMeetState;
  directMeetProps: MeetupCallCardProps;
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

const Banner = (props: BannerProps) => {
  const { banners, directMeetData, directMeetProps } = props;

  // Extract action rendering to a memoized function
  const renderActions = React.useCallback(
    (banner: TBanner) => {
      if (!banner?.variant) return null;

      switch (banner.variant) {
        case DMMeetEventEnum.JOIN_SOON:
          return (
            <div className="flex items-center gap-4">
              {directMeetData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directMeetProps?.onMessage}
                    tooltipContent="Message"
                  />
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directMeetProps?.onJoin}
                    tooltipContent="Answer"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directMeetProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directMeetProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directMeetProps?.onHangup}
                    tooltipContent="Hangup"
                  />
                </>
              )}
            </div>
          );

        case DMMeetEventEnum.ON_HOLD:
          return (
            <div className="flex items-center gap-4">
              {directMeetData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directMeetProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directMeetProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directMeetProps?.onJoin}
                    tooltipContent="Answer"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directMeetProps?.onHangup}
                    tooltipContent="Hangup"
                  />
                </>
              )}
            </div>
          );
        case DMMeetEventEnum.RESUMED:
          return (
            <div className="flex items-center gap-4">
              {directMeetData?.userSide === "Receiver" ? (
                <>
                  <ActionButton
                    icon={faPhoneSolid}
                    color="#22C55E"
                    onClick={directMeetProps?.onJoin}
                    tooltipContent="Answer"
                  />

                  <Menu
                    items={[
                      {
                        title: "2 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directMeetProps?.onJoiningSoon &&
                          directMeetProps?.onJoiningSoon(2),
                      },
                      {
                        title: "5 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directMeetProps?.onJoiningSoon &&
                          directMeetProps?.onJoiningSoon(5),
                      },
                      {
                        title: "10 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directMeetProps?.onJoiningSoon &&
                          directMeetProps?.onJoiningSoon(10),
                      },
                      {
                        title: "15 Min",
                        icon: faStopwatch,
                        handler: () =>
                          directMeetProps?.onJoiningSoon &&
                          directMeetProps?.onJoiningSoon(15),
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
                    onClick={directMeetProps?.onReject}
                    tooltipContent="Decline"
                  />
                </>
              ) : (
                <>
                  <ActionButton
                    icon={faEnvelope}
                    color="#22C55E"
                    onClick={directMeetProps?.onMessage}
                    tooltipContent="Message"
                  />

                  <ActionButton
                    icon={faPause}
                    color="#EAB308"
                    onClick={directMeetProps?.onWait}
                    tooltipContent="Wait"
                  />

                  <ActionButton
                    icon={faPhoneHangup}
                    color="#EF4444"
                    onClick={directMeetProps?.onHangup}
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
    [directMeetData?.userSide, directMeetProps],
  );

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
              {directMeetData?.currentStatus === DMMeetEventEnum.JOIN_SOON && (
                <CountDownTimer
                  initialMinutes={directMeetData?.joiningSoonDelayMinutes || 5}
                />
              )}
              {directMeetData?.currentStatus === DMMeetEventEnum.ON_HOLD && (
                <CountUpTimer />
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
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
