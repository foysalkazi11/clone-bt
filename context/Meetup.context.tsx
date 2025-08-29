"use client";
import notification from "library/notification";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { MeetupSubscriptionInput } from "@av-meetup-core/schemas";
import { AVMeetup, MyActiveMeetupResponse } from "@av-meetup-core/types";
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
import React, {
  useCallback,
  useEffect,
  useRef,
  useMemo,
  useState,
  SetStateAction,
} from "react";
import { createContext, useContext } from "react";
import { useTenant } from "./Tenant.context";
import { useUser } from "./Auth.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Call, { ICall } from "@atomic/organism/Alert/Call.component";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";
import { useIntersectionObserver } from "@av-meetup-react/hooks";
import useDebounce from "hooks/useDebounce";
import { GetMyActiveMeetupsSubscriptionVariables } from "@av-meetup-core/schemas/subscriptions/get-my-active-meetups-subscription.graphql";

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
    meetups: AVMeetup[]; // Array of meetups
    total: number; // Total count from backend
    loading: boolean; // Loading state
    loadingMore: boolean;
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    page: number;
    joinedMeetup?: AVMeetup;
    setJoinedMeetup?: (meetup: AVMeetup) => void;
    setMeetups: React.Dispatch<
      React.SetStateAction<{
        meetups: AVMeetup[];
        total: number;
        loading: boolean;
      }>
    >;
    findMeetup: (meetupId: string) => AVMeetup | undefined | null;
    handleGetMeetups: () => void;
    updateMeetup: (meetup: AVMeetup) => void;
    createMeetup: (meetup: AVMeetup) => void;
    getMeetupById: (id: string) => void;
    currentMeetup: AVMeetup | undefined;
  };
  lastMeetupRef: React.RefObject<HTMLDivElement> | null;
  scrollAreaRef: React.RefObject<HTMLDivElement> | null;
  pastMeetups: {
    meetups: AVMeetup[];
    setMeetups: React.Dispatch<
      React.SetStateAction<{
        meetups: AVMeetup[];
        total: number;
        loading: boolean;
      }>
    >;
    total: number; // Total count from backend
    loading: boolean; // Loading state
    loadingMore: boolean;
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    page: number;
    handleGetMeetups: () => void;
  };
  switchingMeetup: {
    isSwitching: boolean;
    setIsSwitching: React.Dispatch<React.SetStateAction<boolean>>;
    myActiveMeetups: MyActiveMeetupResponse[];
    setMyActiveMeetups: React.Dispatch<
      React.SetStateAction<MyActiveMeetupResponse[]>
    >;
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
    total: 0,
    loading: false,
    page: 0,
    loadingMore: false,
    searchTerm: "",
    setSearchTerm: () => {},
    setPage: () => {},
    setMeetups: () => {},
    findMeetup: () => null,
    handleGetMeetups: () => {},
    updateMeetup: () => {},
    createMeetup: () => {},
    getMeetupById: () => {},
    currentMeetup: undefined,
  },
  scrollAreaRef: null,
  lastMeetupRef: null,
  pastMeetups: {
    meetups: [],
    setMeetups: () => {},
    total: 0,
    loading: false,
    loadingMore: false,
    searchTerm: "",
    setSearchTerm: () => {},
    setPage: () => {},
    page: 0,
    handleGetMeetups: () => {},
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
  switchingMeetup: {
    isSwitching: false,
    setIsSwitching: () => {},
    myActiveMeetups: [],
    setMyActiveMeetups: () => {},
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
  const [currentMeetups, setCurrentMeetups] = useState<{
    meetups: AVMeetup[];
    loading: boolean;
    total: number;
  }>({
    meetups: [],
    loading: false,
    total: 0,
  });
  const [pastMeetups, setPastMeetups] = React.useState<{
    meetups: AVMeetup[];
    total: number;
    loading: boolean;
  }>({
    meetups: [],
    total: 0,
    loading: false,
  });
  const [calling, setCalling] = useState<ICall | null>(null);
  const [currentMeetupsLoading, setCurrentMeetupsLoading] =
    React.useState(false);
  const { id: userId, email } = useUser();
  const searchParams = useSearchParams();
  const { tenant, meetup, space, room } = useParams();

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
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasScrolled, setHasScrolled] = useState(false);
  const [pastPage, setPastPage] = useState(0);
  const [pastLoadingMore, setPastLoadingMore] = useState(false);
  const [pastSearchTerm, setPastSearchTerm] = useState("");
  const pastMeetupSearchDebounce = useDebounce(pastSearchTerm, 500);
  const currentMeetupSearchDebounce = useDebounce(searchTerm, 500);
  const [joinedMeetup, setJoinedMeetup] = useState<AVMeetup>();
  const [isSwitchingMeetup, setIsSwitchingMeetup] = useState(false);
  const [myActiveMeetups, setMyActiveMeetups] = useState<
    MyActiveMeetupResponse[]
  >([]);
  const meetupId = useMemo(
    () => (meetup as string) || (searchParams.get("meetupId") as string),
    [meetup, searchParams],
  );
  const isMeetup = meetupId ? meetupId !== "meetup" : false;
  const [directCallState, setDirectCallState] = useState<DirectCallState>(
    directCallDefaultData,
  );
  const [directMeetState, setDirectMeetState] = useState<DirectMeetState>(
    directMeetDefaultData,
  );
  const [whisperMeetState, setWhisperMeetState] = useState<WhisperMeetState>(
    whisperMeetDefaultData,
  );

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

  const lastMeetupRef = useRef<HTMLDivElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const previousScrollHeightRef = useRef<number>(0);
  const previousScrollTopRef = useRef<number>(0);

  useEffect(() => {
    const el = scrollAreaRef.current;
    if (!el) return;

    const handleScroll = () => setHasScrolled(true);
    el.addEventListener("scroll", handleScroll);

    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const container = scrollAreaRef.current;

        if (!container) return;

        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.5 &&
          hasScrolled &&
          !loadingMore &&
          currentMeetups.meetups.length < currentMeetups.total
        ) {
          previousScrollHeightRef.current = container.scrollHeight;
          previousScrollTopRef.current = container.scrollTop;

          setLoadingMore(true);
          setPage((prev) => prev + 1);
        }
      },
      {
        root: scrollAreaRef.current,
        threshold: 0.5, // relaxed threshold
      },
    );

    const target = lastMeetupRef.current;
    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [
    currentMeetups.meetups.length,
    currentMeetups.total,
    hasScrolled,
    loadingMore,
  ]);

  const handleGetPastMeetups = React.useCallback(async () => {
    if (!service) return;
    try {
      setPastLoadingMore(true);
      //AVMeetupType.DMMeet
      const endMeetupStatus = await service.getMeetups({
        spaceId: space as string,
        type: [AVMeetupType.Meeting, AVMeetupType.ScheduledMeeting],
        roomId: isRoom ? (room as string) : "",
        status: [AVMeetupModeStatus.Closed],
        pagination: {
          limit: 20,
          offset: pastPage * 20,
        },
        sort: {
          by: "createdAt",
          order: "ASC",
        },
        search: pastMeetupSearchDebounce,
      });
      setPastMeetups((prev) => ({
        ...prev,
        meetups:
          pastPage === 0
            ? endMeetupStatus.items
            : [...prev.meetups, ...endMeetupStatus.items], // append on scroll
        loading: false,
        total: endMeetupStatus.totalMeetup,
      }));

      setPastLoadingMore(false);
    } catch (error) {
      console.log(error);
      setPastLoadingMore(false);
    }
  }, [isRoom, pastPage, pastMeetupSearchDebounce, room, service, space]);

  const handleGetCurrentMeetups = React.useCallback(async () => {
    if (!service) return;

    try {
      setCurrentMeetupsLoading(true);

      // Only fetch active meetups if first page
      const activeMeetupsPromise =
        page === 0
          ? service.getActiveMeetups(
              space as string,
              isRoom ? (room as string) : "",
            )
          : Promise.resolve([]);

      const upcomingMeetupsPromise = service.getUpcomingMeetups(
        page + 1,
        10,
        space as string,
      );

      const [activeMeetups, upcomingMeetups] = await Promise.all([
        activeMeetupsPromise,
        upcomingMeetupsPromise,
      ]);

      const normalizedUpcoming = upcomingMeetups.data.map((item: any) => ({
        ...item,
        id: item._id,
      }));

      setCurrentMeetups((prev) => ({
        ...prev,
        meetups: [
          ...(page === 0 ? [] : prev.meetups),
          ...activeMeetups,
          ...normalizedUpcoming,
        ],
        loading: false,
        total:
          (page === 0 ? activeMeetups.length : 0) + upcomingMeetups.meta.total,
      }));

      setCurrentMeetupsLoading(false);
      setLoadingMore(false);

      // Preserve scroll position
      const isAppending = page > 0;

      if (isAppending) {
        requestAnimationFrame(() => {
          const container = scrollAreaRef.current;
          if (container && previousScrollHeightRef.current) {
            const newScrollHeight = container.scrollHeight;
            const scrollDiff =
              newScrollHeight - previousScrollHeightRef.current;
            container.scrollTop = previousScrollTopRef.current + scrollDiff;
          }
        });
      } else {
        // Scroll to top on first load
        requestAnimationFrame(() => {
          const container = scrollAreaRef.current;
          if (container) {
            container.scrollTop = 0;
          }
        });
      }
    } catch (error: any) {
      console.log(error);
      setCurrentMeetupsLoading(false);
    }
  }, [service, space, isRoom, room, page]);

  const handleGetMeetups = React.useCallback(async () => {
    try {
      await handleGetCurrentMeetups();
      await handleGetPastMeetups();
    } catch (error) {
      console.log(error);
    }
  }, [handleGetCurrentMeetups, handleGetPastMeetups]);

  // get meetups by ID

  const getMeetupById = React.useCallback(
    async (id: string) => {
      if (service && id) {
        try {
          let data: AVMeetup = {} as AVMeetup;
          if (userId) {
            data = await service?.getMeetup(id);
          } else {
            if (!passcode) return;
            // return notification("error", "Meetup passcode not found");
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
      return currentMeetups.meetups.find((meet) => meet?.id === meetupId);
    },
    [currentMeetups],
  );

  const createMeetup = (meetup: AVMeetup) => {
    if (!meetup) return;
    if (!meetup.id) return;
    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((prev) => ({
        ...prev,
        meetups: prev.meetups.some((m) => m.id === meetup.id)
          ? prev.meetups // already exists → no change
          : [...prev.meetups, meetup], // append new meetup
      }));
    } else {
      setCurrentMeetups((prev) => ({
        ...prev, // keep loading & total unchanged
        meetups: prev.meetups.some((m) => m.id === meetup.id)
          ? prev.meetups // already exists → no change
          : [...prev.meetups, meetup], // append new meetup
      }));
    }
    console.log({ createMeetup: meetup });
  };

  const removeMeetup = React.useCallback((meetup: AVMeetup) => {
    if (!meetup) return;
    if (!meetup.id) return;
    setCurrentMeetups((prev) => ({
      ...prev, // keeps loading and total the same
      meetups: prev.meetups.filter((meet) => meet?.id !== meetup?.id),
    }));

    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((prev) => ({
        ...prev,
        meetups: prev.meetups.filter((m) => m.id !== meetup.id),
      }));
    }
    console.log({ removeMeetup: meetup });
  }, []);

  const updateMeetup = React.useCallback(
    (meetup: AVMeetup) => {
      if (!meetup) return;
      if (!meetup.id) return;
      if (meetup.status === AVMeetupModeStatus.Closed) {
        // Update pastMeetups
        const isPastMeetupExist = pastMeetups.meetups.find(
          (m) => m.id === meetup.id,
        );
        if (isPastMeetupExist) {
          setPastMeetups((prev) => ({
            ...prev,
            meetups: prev.meetups.map((m) =>
              m.id === meetup.id ? { ...m, ...meetup } : m,
            ),
          }));
        } else {
          setPastMeetups((prev) => ({
            ...prev,
            meetups: [meetup, ...prev.meetups],
          }));
        }
      } else {
        // Update currentMeetups
        const isCurrentMeetupExist = currentMeetups.meetups.find(
          (m) => m.id === meetup.id,
        );

        setCurrentMeetups((prev) => {
          const isCurrentMeetupExist = prev.meetups.find(
            (m) => m.id === meetup.id,
          );
          if (isCurrentMeetupExist) {
            return {
              ...prev,
              meetups: prev.meetups.map((meet) =>
                meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
              ),
            };
          } else {
            return {
              ...prev,
              meetups: [meetup, ...prev.meetups],
            };
          }
        });
      }

      console.log({ updateMeetup: meetup });
    },
    [currentMeetups.meetups, pastMeetups.meetups],
  );

  const reminderMeetup = useCallback(
    (meetup: AVMeetup) => {
      if (!meetup) return;
      if (!meetup.id) return;
      if (findMeetup(meetup?.id || "")) {
        setCurrentMeetups((prev) => ({
          ...prev,
          meetups: prev.meetups.map((meet) =>
            meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
          ),
        }));
        if (meetup.status === AVMeetupModeStatus.Closed) {
          setPastMeetups((prev) => ({
            ...prev,
            meetups: prev.meetups.map((m) =>
              m.id === meetup.id ? { ...m, ...meetup } : m,
            ),
          }));
        }
        console.log({ reminderMeetup: meetup });
      } else {
        createMeetup(meetup);
      }
    },
    [findMeetup],
  );
  const handleMyActiveMeetupsUpdated = React.useCallback(
    (meetups: MyActiveMeetupResponse[]) => {
      console.log({ handleMyActiveMeetupsUpdated: meetups });
      setMyActiveMeetups(meetups);
    },
    [],
  );

  const subscriptionVariableMyActiveMeetups: GetMyActiveMeetupsSubscriptionVariables =
    useMemo(
      () => ({
        userId: (userId as string) || "",
        emailId: (email as string) || "",
      }),
      [userId, email],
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
  // const subScriptionVariableSchedule: MeetupSubscriptionIroomnput = useMemo(
  //   () => ({
  //     spaceId: space as string,
  //     roomId: isRoom ? ( as string) : "",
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
    if (!meetupId) return notification("error", "Meetup not found");
    if (!passcode) return notification("error", "passcode not found");
    try {
      hasJoinedRef.current = true; // Mark as joined before the async operation
      await actions.joinMeetupAsGuest({
        email: data.email,
        id: (meetupId as string) || "",
        passcode,
      });
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
    } catch (error) {
      hasJoinedRef.current = false; // Reset if join fails
      throw error;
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
      throw error;
    }
  });

  React.useEffect(() => {
    if (space && userId) {
      // setPage(0);
      // setPastPage(0);
      // setSearchTerm("");
      // setPastSearchTerm("");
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
      // service?.onMyActiveMeetupsUpdated(handleMyActiveMeetupsUpdated, {
      //   ...subscriptionVariableMyActiveMeetups,
      // });
    }
  }, [
    service,
    subScriptionVariableMeetup,
    updateMeetup,
    removeMeetup,
    reminderMeetup,
    handleMyActiveMeetupsUpdated,
    //subscriptionVariableMyActiveMeetups,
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
        scrollAreaRef,
        currentMeetups: {
          ...currentMeetups,
          setMeetups: setCurrentMeetups,
          findMeetup,
          searchTerm,
          joinedMeetup,
          setJoinedMeetup,
          setPage,
          setSearchTerm,
          page,
          loadingMore,
          handleGetMeetups: handleGetCurrentMeetups,
          updateMeetup,
          createMeetup,
          getMeetupById,
          currentMeetup,
        },
        lastMeetupRef,
        pastMeetups: {
          meetups: pastMeetups.meetups,
          setMeetups: setPastMeetups,
          total: pastMeetups.total,
          loading: pastMeetups.loading,
          loadingMore: pastLoadingMore,
          searchTerm: pastSearchTerm,
          setSearchTerm: setPastSearchTerm,
          setPage: setPastPage,
          page: pastPage,
          handleGetMeetups: handleGetPastMeetups,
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

        switchingMeetup: {
          isSwitching: isSwitchingMeetup,
          setIsSwitching: setIsSwitchingMeetup,
          myActiveMeetups,
          setMyActiveMeetups,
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
