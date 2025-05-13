"use client";
import notification from "library/notification";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { MeetupSubscriptionInput } from "@av-meetup-core/schemas";
import { AVMeetup, AVParticipant } from "@av-meetup-core/types";
import {
  MeetupGuestSocketProvider,
  MeetupProvider,
  PusherContext,
  PusherProvider,
  useMeetup,
  useMeetupGuestSocketListener,
  usePusher,
} from "@av-meetup-react/contexts";
import {
  useParams,
  usePathname,
  useSearchParams,
  useRouter,
} from "next/navigation";
import React, { useCallback, useMemo, useState } from "react";
import { createContext, useContext } from "react";
import { useTenant } from "./Tenant.context";
import { useUser } from "./Auth.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Call, { ICall } from "@atomic/organism/Alert/Call.component";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";

export enum WhisperMeetEventEnum {
  INITIATED = "whisper.initiated",
  JOINED = "whisper.joined",
  RESUMED = "whisper.resumed",
  REJECTED = "whisper.rejected",
  ENDED = "whisper.ended",
  HANG = "whisper.hung_up",
  NOT_ANSWERED = "whisper.not-answered",
  ACCEPTED = "whisper.accepted",
  ON_HOLD = "whisper.on-hold",
  JOIN_SOON = "whisper.join-soon",
}

export type BaseMeetState = {
  show: boolean;
  userSide: "Caller" | "Receiver";
  callerData?: Member | null;
  receiverData?: Member | null;
  joiningSoonDelayMinutes?: number | null;
  currentFeedbackData?: any;
  meetInfo?: AVMeetup | null;
  callViewType?: "Modal" | "Banner";
  actionButDisable: boolean;
};

export type DirectCallState = BaseMeetState & {
  currentStatus: DirectCallEventEnum | null;
};

export type DirectMeetState = BaseMeetState & {
  currentStatus: DMMeetEventEnum | null;
};

export type WhisperMeetState = BaseMeetState & {
  currentStatus: WhisperMeetEventEnum | null;
};

export const directCallDefaultData: DirectCallState = {
  show: false,
  userSide: "Caller",
  currentStatus: null,
  callerData: null,
  receiverData: null,
  joiningSoonDelayMinutes: 0,
  currentFeedbackData: {},
  meetInfo: null,
  callViewType: "Modal",
  actionButDisable: true,
};
export const directMeetDefaultData: DirectMeetState = {
  show: false,
  userSide: "Caller",
  currentStatus: null,
  callerData: null,
  receiverData: null,
  joiningSoonDelayMinutes: 0,
  currentFeedbackData: {},
  meetInfo: null,
  callViewType: "Modal",
  actionButDisable: true,
};
export const whisperMeetDefaultData: WhisperMeetState = {
  show: false,
  userSide: "Caller",
  currentStatus: null,
  callerData: null,
  receiverData: null,
  joiningSoonDelayMinutes: 0,
  currentFeedbackData: {},
  meetInfo: null,
  callViewType: "Modal",
  actionButDisable: true,
};

interface IMeetupContext {
  userMeetupStatus: {
    isPreviewed: boolean;
    isJoined: boolean;
  };
  updateUserMeetupStatus: (value: IMeetupContext["userMeetupStatus"]) => void;
  isMeetup: boolean;
  isMeetupShowInCenterPanel?: boolean;
  meetupId: string;
  scheduleMeetId: string;
  currentMeetups: {
    meetups: AVMeetup[];
    setMeetups: React.Dispatch<React.SetStateAction<AVMeetup[]>>;
    findMeetup: (meetupId: string) => AVMeetup | undefined | null;
    handleGetMeetups: () => void;
    updateMeetup: (meetup: AVMeetup) => void;
    createMeetup: (meetup: AVMeetup) => void;
    getMeetupById: (id: string) => void;
    currentMeetup: AVMeetup | undefined;
    loading?: boolean;
  };
  pastMeetups: {
    meetups: AVMeetup[];
    setMeetups: React.Dispatch<React.SetStateAction<AVMeetup[]>>;
  };
  meetupCalling: {
    calling: ICall | null;
    setCalling: React.Dispatch<React.SetStateAction<ICall | null>>;
  };
  meetupDirectCall: {
    state: DirectCallState;
    setDirectCallState: React.Dispatch<React.SetStateAction<DirectCallState>>;
  };
  meetupDirectMeet: {
    state: DirectMeetState;
    setDirectMeetState: React.Dispatch<React.SetStateAction<DirectMeetState>>;
  };
  meetupWhisperMeet: {
    state: WhisperMeetState;
    setWhisperMeetState: React.Dispatch<React.SetStateAction<WhisperMeetState>>;
  };
}
const MeetupContext = createContext<IMeetupContext>({
  userMeetupStatus: { isPreviewed: false, isJoined: false },
  updateUserMeetupStatus: () => {},
  isMeetup: false,
  meetupId: "",
  scheduleMeetId: "",
  currentMeetups: {
    meetups: [],
    setMeetups: () => {},
    findMeetup: () => null,
    handleGetMeetups: () => {},
    updateMeetup: () => {},
    createMeetup: () => {},
    getMeetupById: () => {},
    currentMeetup: undefined,
    loading: false,
  },
  pastMeetups: {
    meetups: [],
    setMeetups: () => {},
    // findMeetup: () => null,
    // handleGetMeetups: () => {},
    // updateMeetup: () => {},
    // createMeetup: () => {},
    // getMeetupById: () => {},
    // currentMeetup: undefined,
  },
  meetupCalling: {
    calling: null,
    setCalling: () => {},
  },
  meetupDirectCall: {
    state: directCallDefaultData,
    setDirectCallState: () => {},
  },
  meetupDirectMeet: {
    state: directMeetDefaultData,
    setDirectMeetState: () => {},
  },
  meetupWhisperMeet: {
    state: whisperMeetDefaultData,
    setWhisperMeetState: () => {},
  },
});

const MeetupGlobalWarper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { slug } = useTenant();

  const user = useUser();
  return (
    <PusherProvider
      tenantId={(slug as string) || ""}
      userId={user.id}
      idToken={user.token}
    >
      <PusherContext.Consumer>
        {(pusher) => (
          <MeetupProvider
            tenantId={(slug as string) || ""}
            userId={user.id}
            pusher={pusher?.instance}
          >
            <MeetupGuestSocketProvider>
              <MeetupContextProvider>{children}</MeetupContextProvider>
            </MeetupGuestSocketProvider>
          </MeetupProvider>
        )}
      </PusherContext.Consumer>
    </PusherProvider>
  );
};

const MeetupContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [userMeetupStatus, setUserMeetupStatus] = React.useState<
    IMeetupContext["userMeetupStatus"]
  >({
    isPreviewed: false,
    isJoined: false,
  });
  const [currentMeetups, setCurrentMeetups] = React.useState<AVMeetup[]>([]);
  const [pastMeetups, setPastMeetups] = React.useState<AVMeetup[]>([]);
  const [calling, setCalling] = useState<ICall | null>(null);
  const [currentMeetupsLoading, setCurrentMeetupsLoading] =
    React.useState(false);
  const { id: userId } = useUser();
  const searchParams = useSearchParams();
  const { tenant, meetup, space, room } = useParams();
  const isMeetup = meetup ? meetup !== "meetup" : false;
  //   if (!idTokenString) return children;
  const { service, actions } = useMeetup();
  const isRoom = room !== "room";
  const passcode = searchParams.get("passcode");
  const pathName = usePathname();
  const isMeetupPath = pathName.includes(`/meetups`);
  const hasJoinedRef = React.useRef(false);
  const hasDenyRef = React.useRef(false);
  const router = useRouter();
  const navigate = useNavigation();
  const meetupId = useMemo(
    () => (meetup as string) || (searchParams.get("meetupId") as string),
    [meetup, searchParams],
  );
  const [directCallState, setDirectCallState] = useState<DirectCallState>(
    directCallDefaultData,
  );
  const [directMeetState, setDirectMeetState] = useState<DirectMeetState>(
    directMeetDefaultData,
  );
  const [whisperMeetState, setWhisperMeetState] = useState<WhisperMeetState>(
    whisperMeetDefaultData,
  );
  //   const handleMeetInitiated = (data: any) => {
  //     alert(`Meeting Initiated: ${JSON.stringify(data)}`);
  //     console.log("Events received from Direct Call Notification", data);
  //   };
  //   useDirectCallNotifications({
  //     callbacks: {
  //       onMeetInitiated: handleMeetInitiated,
  //     },
  //   });
  //   useDmMeetNotifications({
  //   callbacks: {
  //     onMeetInitiated: handleMeetInitiated,
  //   },
  // });
  // useDmMeetNotifications({
  //   callbacks: {
  //     onMeetInitiated: handleMeetInitiated,
  //   },
  // });
  //   useDmMeetNotifications({
  //   callbacks: {
  //   onMeetInitiated: (payload) => {
  //     console.log("Meet Initiated from backend:", payload);}}
  // });

  // is meetup banner call active

  const isMeetupShowInCenterPanel = React.useMemo(
    () =>
      (directCallState?.show && directCallState.callViewType === "Banner") ||
      (directMeetState?.show && directMeetState?.callViewType === "Banner") ||
      (whisperMeetState?.show && whisperMeetState?.callViewType === "Banner"),
    [
      directCallState.callViewType,
      directCallState?.show,
      directMeetState?.callViewType,
      directMeetState?.show,
      whisperMeetState?.callViewType,
      whisperMeetState?.show,
    ],
  );

  const handleGetMeetups = React.useCallback(async () => {
    if (service) {
      try {
        setCurrentMeetupsLoading(true);
        // const response = await service.getActiveMeetups(space as string);
        const response = await service.getMeetups({
          spaceId: space as string,
          type: [
            AVMeetupType.Meeting,
            AVMeetupType.ScheduledMeeting,
            AVMeetupType.Permalink,
          ],
          roomId: isRoom ? (room as string) : "",
          status: [AVMeetupModeStatus.Created, AVMeetupModeStatus.Started],
        });

        //AVMeetupType.DMMeet
        setCurrentMeetups(response);
        // const endMeetupStatus = await service.getMeetups({
        //   spaceId: space as string,
        //   type: [AVMeetupType.Meeting, AVMeetupType.ScheduledMeeting],
        //   roomId: isRoom ? (room as string) : "",
        //   status: [AVMeetupModeStatus.Closed],
        // });
        // setPastMeetups(endMeetupStatus);
        //console.log({ endMeetupStatus });
        setCurrentMeetupsLoading(false);
      } catch (error: any) {
        console.log(error);
        setCurrentMeetupsLoading(false);
        // notification(
        //   "error",
        //   error?.response?.data?.message || "Error getting  meetups",
        // );
      }
    }
  }, [isRoom, room, service, space]);

  // get meetups by ID

  const getMeetupById = React.useCallback(
    async (id: string) => {
      if (service && id) {
        try {
          let data: AVMeetup = {} as AVMeetup;
          if (userId) {
            data = await service?.getMeetup(id);
          } else {
            if (!passcode)
              return notification("error", "Meetup passcode not found");
            data = await service?.getGuestMeetup({
              id,
              passcode: passcode || "",
            });
          }

          //console.log("getMeetupById", data);
          //getGuestMeetup
          if (data?.id) {
            createMeetup(data);
          }
        } catch (error) {
          // Handle error
        }
      }
    },

    [passcode, service, userId],
  );

  // useEffect(() => {
  //   console.log({ currentMeetups });
  // }, [currentMeetups]);

  const findMeetup = React.useCallback(
    (meetupId: string) => {
      return currentMeetups.find((meet) => meet?.id === meetupId);
    },
    [currentMeetups],
  );

  const createMeetup = (meetup: AVMeetup) => {
    setCurrentMeetups((preMeetups) =>
      preMeetups.find((meet) => meet?.id === meetup?.id)
        ? preMeetups
        : [...preMeetups, meetup],
    );
    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((preMeetups) =>
        preMeetups.find((meet) => meet?.id === meetup?.id)
          ? preMeetups
          : [...preMeetups, meetup],
      );
    }
    console.log({ createMeetup: meetup });
  };

  const removeMeetup = React.useCallback((meetup: AVMeetup) => {
    setCurrentMeetups((preMeetups) =>
      preMeetups?.filter((meet) => meet?.id !== meetup?.id),
    );
    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((preMeetups) =>
        preMeetups?.filter((meet) => meet?.id !== meetup?.id),
      );
    }
    console.log({ removeMeetup: meetup });
  }, []);

  const updateMeetup = React.useCallback((meetup: AVMeetup) => {
    setCurrentMeetups((preMeetups) =>
      preMeetups?.map((meet) =>
        meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
      ),
    );
    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((preMeetups) =>
        preMeetups?.map((meet) =>
          meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
        ),
      );
    }
    // console.log({ updateMeetup: meetup });

    // if (meetup?.status === AVMeetupModeStatus.Closed) {
    //   removeMeetup(meetup);
    // } else {
    //   setCurrentMeetups((preMeetups) =>
    //     preMeetups?.map((meet) =>
    //       meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
    //     ),
    //   );
    //   console.log({ updateMeetup: meetup });
    // }
  }, []);
  const reminderMeetup = useCallback(
    (meetup: AVMeetup) => {
      if (findMeetup(meetup?.id || "")) {
        setCurrentMeetups((preMeetups) =>
          preMeetups?.map((meet) =>
            meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
          ),
        );
        if (meetup.status === AVMeetupModeStatus.Closed) {
          setPastMeetups((preMeetups) =>
            preMeetups?.map((meet) =>
              meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
            ),
          );
        }
        console.log({ reminderMeetup: meetup });
      } else {
        createMeetup(meetup);
      }
    },
    [findMeetup],
  );

  const subScriptionVariableMeetup: MeetupSubscriptionInput = useMemo(
    () => ({
      spaceId: space as string,
      roomId: isRoom ? (room as string) : "",
      type: [
        AVMeetupType.Meeting,
        AVMeetupType.ScheduledMeeting,
        AVMeetupType.Permalink,
      ],
    }),
    [isRoom, room, space],
  );
  // const subScriptionVariableMeetNow: MeetupSubscriptionInput = useMemo(
  //   () => ({
  //     spaceId: space as string,
  //     roomId: isRoom ? (room as string) : "",
  //     type: [AVMeetupType.Meeting, AVMeetupType.ScheduledMeeting],
  //   }),
  //   [isRoom, room, space],
  // );
  // const subScriptionVariableSchedule: MeetupSubscriptionInput = useMemo(
  //   () => ({
  //     spaceId: space as string,
  //     roomId: isRoom ? (room as string) : "",
  //     type: [AVMeetupType.ScheduledMeeting],
  //   }),
  //   [isRoom, room, space],
  // );

  const currentMeetup = useMemo(
    () => findMeetup(meetupId),
    [findMeetup, meetupId],
  );

  //Listener for join request acceptance
  useMeetupGuestSocketListener("join-request-accepted", async (data) => {
    console.log("Join request accepted:", data);
    if (hasJoinedRef.current) return; // Skip if already joined
    if (!meetup) return notification("error", "Meetup not found");
    if (!passcode) return notification("error", "passcode not found");
    try {
      hasJoinedRef.current = true; // Mark as joined before the async operation
      await actions.joinMeetupAsGuest({
        email: data.email,
        id: (meetup as string) || "",
        passcode,
      });
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
    } catch (error) {
      hasJoinedRef.current = false; // Reset if join fails
    }
  });

  // Listener for join request denial
  useMeetupGuestSocketListener("join-request-denied", (data) => {
    if (hasDenyRef.current) return; // Skip if already deny
    try {
      hasDenyRef.current = true; // Mark as deny before the async operation
      console.log("Join request denied:", data);
      notification("error", "Join request denied");
      router.push(navigate.toTenant());
    } catch (error) {
      console.log(error);
      hasDenyRef.current = false; // Reset if deny fails
    }
  });

  React.useEffect(() => {
    if (space && userId) {
      handleGetMeetups();
    }
  }, [handleGetMeetups, space, userId]);

  //  React.useEffect(() => {
  //    if (!currentMeetup && isMeetup && meetupId) {
  //    getMeetupById(meetupId);
  //    }

  //  }, [currentMeetup, getMeetupById, isMeetup, meetupId]);

  React.useEffect(() => {
    if (service) {
      // service?.onMeetupDeleted(removeMeetup, {
      //   data: subScriptionVariableMeetNow,
      // });
      // service?.onMeetupCreated(createMeetup, {
      //   data: subScriptionVariableMeetNow,
      // });
      // service?.onMeetupUpdated(updateMeetup, {
      //   data: subScriptionVariableMeetNow,
      // });
      service?.onMeetupDeleted(removeMeetup, {
        data: subScriptionVariableMeetup,
      });
      service?.onMeetupCreated(createMeetup, {
        data: subScriptionVariableMeetup,
      });
      service?.onMeetupUpdated(updateMeetup, {
        data: subScriptionVariableMeetup,
      });
      service?.onMeetupReminder(reminderMeetup, {
        data: subScriptionVariableMeetup,
      });
    }
  }, [
    service,
    // subScriptionVariableSchedule,
    // subScriptionVariableMeetNow,
    subScriptionVariableMeetup,
    updateMeetup,
    removeMeetup,
    reminderMeetup,
  ]);

  const updateUserMeetupStatus = (
    value: IMeetupContext["userMeetupStatus"],
  ) => {
    setUserMeetupStatus(value);
  };

  const scheduleMeetId = useMemo(
    () =>
      isMeetup && currentMeetup?.type === AVMeetupType.ScheduledMeeting
        ? meetupId
        : "",
    [currentMeetup?.type, isMeetup, meetupId],
  );

  return (
    <MeetupContext.Provider
      value={{
        userMeetupStatus,
        updateUserMeetupStatus,
        isMeetup,
        isMeetupShowInCenterPanel,
        meetupId,
        scheduleMeetId,
        currentMeetups: {
          meetups: currentMeetups,
          setMeetups: setCurrentMeetups,
          findMeetup,
          handleGetMeetups,
          updateMeetup,
          createMeetup,
          getMeetupById,
          currentMeetup,
          loading: currentMeetupsLoading,
        },
        pastMeetups: {
          meetups: pastMeetups,
          setMeetups: setPastMeetups,
        },
        meetupCalling: {
          calling,
          setCalling,
        },
        meetupDirectCall: {
          state: directCallState,
          setDirectCallState,
        },
        meetupDirectMeet: {
          state: directMeetState,
          setDirectMeetState,
        },
        meetupWhisperMeet: {
          state: whisperMeetState,
          setWhisperMeetState,
        },
      }}
    >
      {children}
    </MeetupContext.Provider>
  );
};

export default MeetupGlobalWarper;

export const useMeetupContext = () => {
  return useContext(MeetupContext);
};
