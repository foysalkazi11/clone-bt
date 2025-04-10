"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useUser } from "context/Auth.context";
import useCallNotification from "context/Notification/useCallNotification";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { playRingtone } from "utils/ui/playNotification";
import { useMeetupContext } from "context/Meetup.context";
import { useMeetup } from "@av-meetup-react/contexts";
import MeetupCallCard from "./MeetupCallCard.component";
import { useDirectCallNotifications } from "@av-meetup-react/hooks";

export interface ICall {
  type: "Meeting";
  meetId: string;
  meetName: string;
  userList: Array<{
    _id: string;
    displayName: string;
  }>;
  context: {
    /** If it is a direct meet */
    chatId?: string;
    /** If it is coming from space */
    space?: string;
    /** If it is coming from room */
    room?: string;
  };
}
const dummyCall: ICall = {
  type: "Meeting",
  meetId: "meet-123-456",
  meetName: "Weekly Team Sync",
  userList: [
    {
      _id: "user-123",
      displayName: "John Doe",
      // image: "https://ui-avatars.com/api/?name=John+Doe&background=random",
    },
  ],
  context: {
    chatId: "chat-789", // for direct meet
    space: "space-abc", // for space meet
    room: "room-xyz", // for room meet
  },
};

const MeetupDirectCall = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);

  // const [ringtone, setRingtone] = useState<HTMLAudioElement>(
  //   new Audio(`/assets/audio/call.mp3`),
  // );
  // const [calling, setCalling] = useState<ICall | null>(null);
  const [loading, setLoading] = useState(false);
  const [joining, setJoining] = React.useState(false);
  const { meetupDirectCall } = useMeetupContext();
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
      },
      onMeetAccepted: (data) => {
        console.log("onMeetAccepted", data);
      },
      onMeetRejected: (data) => {
        console.log("onMeetRejected", data);
      },
      onMeetJoinSoon: (data) => {
        console.log("onMeetJoinSoon", data);
      },
      onMeetEnded: (data) => {
        console.log("onMeetEnded", data);
      },
      onMeetJoined: (data) => {
        console.log("onMeetJoined", data);
      },
      onMeetOnHold: (data) => {
        console.log("onMeetOnHold", data);
      },
      onMeetResumeRequired: (data) => {
        console.log("onMeetResumeRequired", data);
      },
    },
  });

  const { actions } = useMeetup();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRingtone(new Audio(`/assets/audio/call.mp3`));
    }
    //setCalling(dummyCall);
  }, []);

  const clearLoader = () => {
    setLoading(false);
    setJoining(false);
  };

  const { id } = useUser();
  const router = useRouter();
  const navigate = useNavigation();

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

  return (
    <MeetupCallCard
      show={false}
      users={[]}
      cardUser="Receiver"
      subText="is calling to you"
      onJoin={() => {}}
      onReject={() => {}}
      isInAlreadyMeetup={false}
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
