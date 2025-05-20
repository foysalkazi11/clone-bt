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

const Call = () => {
  const [ringtone, setRingtone] = useState<HTMLAudioElement | null>(null);

  // const [ringtone, setRingtone] = useState<HTMLAudioElement>(
  //   new Audio(`/assets/audio/call.mp3`),
  // );
  // const [calling, setCalling] = useState<ICall | null>(null);
  const [loading, setLoading] = useState(false);
  const [joining, setJoining] = React.useState(false);
  const { updateUserMeetupStatus, isMeetup, meetupId, meetupCalling } =
    useMeetupContext();
  const { calling, setCalling } = meetupCalling;
  const { actions } = useMeetup();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRingtone(new Audio(`/assets/audio/call.mp3`));
    }
    //setCalling(dummyCall);
  }, []);

  const isInAlreadyMeetup = useMemo(
    () => Boolean(isMeetup && meetupId), // Ensure it's a boolean
    [isMeetup, meetupId],
  );

  const clearLoader = () => {
    setLoading(false);
    setJoining(false);
  };

  const { id } = useUser();
  const router = useRouter();
  const navigate = useNavigation();

  useCallNotification((call: ICall) => {
    // Reseting join status before showing the call modal
    clearLoader();
    setCalling(call);
    if (ringtone) {
      playRingtone(ringtone, 5000, () => {
        console.log(joining);
        // If joining, we don't want the modal to be hidden
        if (!joining) setCalling(null);
      });
    }
  });

  if (!calling) return null;
  const remainingUsers = calling.userList.filter((user) => user._id !== id);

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

  const onJoin = async () => {
    if (!calling) return;
    if (isInAlreadyMeetup) {
      await actions.leaveMeetup();
    }
    endRingtone();
    setJoining(false);
    setCalling(null);
    setLoading(true);
    // toggle("right");
    // await actions.leaveMeetup();

    if (calling?.context?.chatId) {
      router.push(
        navigate.toSpace({
          space: "home",
          page: routes.library.messages,
          extension: [calling?.context?.chatId, "conversation", "mirror"],
          queryParams: {
            meetup: calling?.meetId || "",
          },
        }),
      );
    } else {
      router.push(
        navigate.toSpace(
          {
            space: calling.context?.space,
            room: calling.context?.room,
            page: routes.library.meetups,
            extension: ["mirror", calling.meetId],
            queryParams: {
              chatId: calling.context?.chatId || "",
            },
          },
          !!calling.context?.room,
        ),
      );
    }

    updateUserMeetupStatus({ isPreviewed: true, isJoined: false });
  };

  const onReject = () => {
    endRingtone();
    clearLoader();
    setCalling(null);
  };

  return (
    <MeetupCallCard
      show={calling !== null}
      users={remainingUsers}
      cardUser="Receiver"
      subText="is calling to you"
      onJoin={onJoin}
      onReject={onReject}
      onCallNavigateToVideo={() => {}}
      isInAlreadyMeetup={isInAlreadyMeetup}
    />
  );
};

export default Call;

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
