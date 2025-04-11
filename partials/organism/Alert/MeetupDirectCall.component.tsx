"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useUser } from "context/Auth.context";
import useCallNotification from "context/Notification/useCallNotification";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { playRingtone } from "utils/ui/playNotification";
import {
  directCallDefaultData,
  useMeetupContext,
} from "context/Meetup.context";
import { useMeetup } from "@av-meetup-react/contexts";
import MeetupCallCard, {
  FeedbackText,
  FeedbackTextProps,
} from "./MeetupCallCard.component";
import { useDirectCallNotifications } from "@av-meetup-react/hooks";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import { faPhone } from "@fortawesome/pro-light-svg-icons";
import { useBanner } from "context/Banner.context";

const MeetupDirectCall = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);

  // const [ringtone, setRingtone] = useState<HTMLAudioElement>(
  //   new Audio(`/assets/audio/call.mp3`),
  // );
  // const [calling, setCalling] = useState<ICall | null>(null);
  const { addBanner, removeBanner } = useBanner();
  const [loading, setLoading] = useState(false);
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
    joinSoon,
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
      onMeetAccepted: (data) => {
        console.log("onMeetAccepted", data);
        setDirectCallState((pre) => ({
          ...pre,
          currentStatus: DirectCallEventEnum.Accepted,
          currentFeedbackData: pre?.currentFeedbackData
            ? { ...pre?.currentFeedbackData, ...data }
            : data,
        }));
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

  const endRingtone = () => {
    if (ringtone) {
      ringtone.pause();
      ringtone.currentTime = 0;
    }
  };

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

  return (
    <MeetupCallCard
      feedBackText={<FeedbackText {...feedBackText} />}
      startRingTone={userSide === "Caller" ? false : true}
      show={show}
      users={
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
            ]
      }
      cardUser={userSide}
      subText={
        userSide === "Caller" ? "Yor are voice calling" : "is Voice calling you"
      }
      onJoin={
        userSide === "Caller"
          ? () => {}
          : () => {
              accept({
                callId: currentFeedbackData?.callId,
                callerId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
                receiverId:
                  receiverData?.userId || currentFeedbackData?.receiver?.userId,
              });
              endRingtone();
            }
      }
      onReject={
        userSide === "Caller"
          ? () => {}
          : () => {
              reject({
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
              endRingtone();
            }
      }
      onJoiningSoon={
        userSide === "Caller"
          ? () => {}
          : (delayMinutes: number) => {
              joinSoon({
                callId: currentFeedbackData?.callId,
                userId: currentFeedbackData?.receiverId || receiverData?.userId,
                delayMinutes,
              });
              endRingtone();
            }
      }
      onHangup={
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
          : () => {}
      }
      onWait={
        userSide === "Caller"
          ? () => {
              hold({
                callId: currentFeedbackData?.callId,
                userId:
                  callerData?.userId || currentFeedbackData?.caller?.userId,
              });
            }
          : () => {}
      }
      onMessage={
        userSide === "Caller"
          ? () => {
              sendMessage("Message");
            }
          : () => {}
      }
      isInAlreadyMeetup={false}
      indicatorIcon={faPhone}
    />
  );
};

export default MeetupDirectCall;

// const USERS: ChatFragment["userList"] = [
//   {
//     _id: "6776d4f2ba1d55e5ed3050c1",
//     displayName: "gabriel",
//     email: "gabriel@blending101.com",
//     __typename: "UserProfile",
//   },
//   {
//     _id: "677764da41b2f14d2d68dbdd",
//     displayName: "foysalkazi11",
//     email: "foysalkazi11@gmail.com",
//     __typename: "UserProfile",
//   },
//   {
//     _id: "677769a155a0601d75bcde6c",
//     displayName: "badhonkhanbk007",
//     email: "badhonkhanbk007@gmail.com",
//     __typename: "UserProfile",
//   },
//   {
//     _id: "67776b6505cdb616a3029c58",
//     displayName: "wahidhoquee",
//     email: "wahidhoquee@gmail.com",
//     __typename: "UserProfile",
//   },
//   {
//     _id: "677a5e6e0e4b5d497e4534b4",
//     displayName: "jubel8180",
//     email: "jubel8180@gmail.com",
//     __typename: "UserProfile",
//   },
// ];
