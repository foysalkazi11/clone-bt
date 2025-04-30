"use client";
import notification from "library/notification";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { MeetupSubscriptionInput } from "@av-meetup-core/schemas";
import { AVMeetup, AVParticipant } from "@av-meetup-core/types";
import {
  MeetupGuestSocketProvider,
  MeetupProvider,
  PusherProvider,
  useMeetup,
  useMeetupGuestSocketListener,
} from "@av-meetup-react/contexts";
import {
  useParams,
  usePathname,
  useSearchParams,
  useRouter,
} from "next/navigation";
import React, { use, useCallback, useMemo, useState } from "react";
import { createContext, useContext } from "react";
import { useTenant } from "./Tenant.context";
import { useUser } from "./Auth.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Call, { ICall } from "@atomic/organism/Alert/Call.component";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import MeetupDirectCall from "@atomic/organism/Alert/MeetupDirectCall.component";

export type DirectCallState = {
  show: boolean;
  userSide: "Caller" | "Receiver";
  currentStatus: DirectCallEventEnum | null;
  callerData?: Member | null;
  receiverData?: Member | null;
  joiningSoonDelayMinutes?: number | null;
  currentFeedbackData?: any;
  meetInfo?: AVMeetup | null;
  callViewType?: "Modal" | "Banner";
  // methods?: {
  //   subscribe?: (
  //     eventName: string,
  //     callback: Function,
  //     context?: any,
  //   ) => () => void;
  //   sendMessage?: (message: string) => void;
  //   initiate?: (data: InitiateDirectCallArgs) => Promise<any> | undefined;
  //   accept?: (data: AcceptDirectCallArgs) => Promise<any> | undefined;
  //   reject?: (data: RejectDirectCallArgs) => Promise<any> | undefined;
  //   hold?: (data: HoldCallArgs) => Promise<any> | undefined;
  //   end?: (data: EndDirectCallArgs) => Promise<any> | undefined;
  //   joinSoon?: (data: JoinSoonArgs) => Promise<any> | undefined;
  //   [key: string]: any;
  // };
};

export type DirectMeetState = {
  show: boolean;
  userSide: "Caller" | "Receiver";
  currentStatus: DMMeetEventEnum | null;
  callerData?: Member | null;
  receiverData?: Member | null;
  joiningSoonDelayMinutes?: number | null;
  currentFeedbackData?: any;
  meetInfo?: AVMeetup | null;
  callViewType?: "Modal" | "Banner";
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
};

import { InitiateDMMeetArgs } from "@av-meetup-core/schemas/mutations/initate-dm-meet.graphql";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";
import MeetupDirectMeet from "@atomic/organism/Alert/MeetupDirectMeet.component";
interface IMeetupContext {
  userMeetupStatus: {
    isPreviewed: boolean;
    isJoined: boolean;
  };
  updateUserMeetupStatus: (value: IMeetupContext["userMeetupStatus"]) => void;
  isMeetup: boolean;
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
    // findMeetup: (meetupId: string) => AVMeetup | undefined | null;
    // handleGetMeetups: () => void;
    // updateMeetup: (meetup: AVMeetup) => void;
    // createMeetup: (meetup: AVMeetup) => void;
    // getMeetupById: (id: string) => void;
    // currentMeetup: AVMeetup | undefined;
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
      <MeetupProvider tenantId={(slug as string) || ""} userId={user.id}>
        <MeetupGuestSocketProvider>
          <MeetupContextProvider>{children}</MeetupContextProvider>
        </MeetupGuestSocketProvider>
      </MeetupProvider>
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

  const handleGetMeetups = React.useCallback(async () => {
    if (service) {
      try {
        setCurrentMeetupsLoading(true);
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
        // const response = await service.getActiveMeetups();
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
      }}
    >
      {/* <Call /> */}
      <MeetupDirectMeet />
      <MeetupDirectCall />
      {children}
    </MeetupContext.Provider>
  );
};

export default MeetupGlobalWarper;

export const useMeetupContext = () => {
  return useContext(MeetupContext);
};
