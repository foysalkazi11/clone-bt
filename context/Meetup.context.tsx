"use client";
import notification from "library/notification";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { MeetupSubscriptionInput } from "@av-meetup-core/schemas";
import { AVMeetup } from "@av-meetup-core/types";
import {
  MeetupGuestSocketProvider,
  MeetupProvider,
  useMeetup,
} from "@av-meetup-react/contexts";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import React, { use, useMemo } from "react";
import { createContext, useContext } from "react";
import { useTenant } from "./Tenant.context";
import { useUser } from "./Auth.context";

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
});

const MeetupGlobalWarper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { slug } = useTenant();

  return (
    <MeetupProvider tenantId={(slug as string) || ""}>
      <MeetupContextProvider>
        <MeetupGuestSocketProvider>{children}</MeetupGuestSocketProvider>
      </MeetupContextProvider>
    </MeetupProvider>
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
  const [currentMeetupsLoading, setCurrentMeetupsLoading] =
    React.useState(false);
  const { id: userId } = useUser();
  const searchParams = useSearchParams();
  const { tenant, meetup, space, room } = useParams();
  const isMeetup = meetup ? meetup !== "meetup" : false;
  //   if (!idTokenString) return children;
  const { service } = useMeetup();
  const isRoom = room !== "room";
  const passcode = searchParams.get("passcode");
  const pathName = usePathname();
  const isMeetupPath = pathName.includes(`/meetups`);

  const meetupId = useMemo(
    () => (isMeetup ? (meetup as string) : ""),
    [isMeetup, meetup],
  );

  const handleGetMeetups = React.useCallback(async () => {
    if (service) {
      try {
        setCurrentMeetupsLoading(true);
        const response = await service.getMeetups({
          spaceId: space as string,
          type: [AVMeetupType.Meeting, AVMeetupType.ScheduledMeeting],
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
  }, [space, service, isRoom, room]);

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
        : [meetup, ...preMeetups],
    );
    if (meetup.status === AVMeetupModeStatus.Closed) {
      setPastMeetups((preMeetups) =>
        preMeetups.find((meet) => meet?.id === meetup?.id)
          ? preMeetups
          : [meetup, ...preMeetups],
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
    console.log({ updateMeetup: meetup });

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
  const reminderMeetup = (meetup: AVMeetup) => {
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
  };

  const subScriptionVariableMeetNow: MeetupSubscriptionInput = useMemo(
    () => ({
      spaceId: space as string,
      roomId: isRoom ? (room as string) : "",
      type: [AVMeetupType.Meeting],
    }),
    [isRoom, room, space],
  );
  const subScriptionVariableSchedule: MeetupSubscriptionInput = useMemo(
    () => ({
      spaceId: space as string,
      roomId: isRoom ? (room as string) : "",
      type: [AVMeetupType.ScheduledMeeting],
    }),
    [isRoom, room, space],
  );

  const currentMeetup = useMemo(
    () => findMeetup(meetupId),
    [findMeetup, meetupId],
  );

  // React.useEffect(() => {
  //   if (!currentMeetup && isMeetup && meetupId) {
  //     getMeetupById(meetupId);
  //   }

  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [currentMeetup, isMeetup, meetupId]);

  React.useEffect(() => {
    if (isMeetupPath && userId) {
      handleGetMeetups();
    }
  }, [handleGetMeetups, isMeetupPath, userId]);

  //  React.useEffect(() => {
  //    if (!currentMeetup && isMeetup && meetupId) {
  //    getMeetupById(meetupId);
  //    }

  //  }, [currentMeetup, getMeetupById, isMeetup, meetupId]);

  React.useEffect(() => {
    if (service) {
      service?.onMeetupDeleted(removeMeetup, {
        data: subScriptionVariableMeetNow,
      });
      service?.onMeetupCreated(createMeetup, {
        data: subScriptionVariableMeetNow,
      });
      service?.onMeetupUpdated(updateMeetup, {
        data: subScriptionVariableMeetNow,
      });
      service?.onMeetupDeleted(removeMeetup, {
        data: subScriptionVariableSchedule,
      });
      service?.onMeetupCreated(createMeetup, {
        data: subScriptionVariableSchedule,
      });
      service?.onMeetupUpdated(updateMeetup, {
        data: subScriptionVariableSchedule,
      });
      service?.onMeetupReminder(reminderMeetup, {
        data: subScriptionVariableSchedule,
      });
    }
  }, [
    service,
    subScriptionVariableSchedule,
    subScriptionVariableMeetNow,
    updateMeetup,
    removeMeetup,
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
