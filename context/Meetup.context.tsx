"use client";
import { MeetupProvider } from "@bigtopa/meetup-react";
import { useAuthSession } from "hooks/api/useAuthSession";
import { useParams } from "next/navigation";
import React from "react";
import { createContext, useContext } from "react";

interface IMeetupContext {
  userMeetupStatus: {
    isPreviewed: boolean;
    isJoined: boolean;
  };
  updateUserMeetupStatus: (value: IMeetupContext["userMeetupStatus"]) => void;
  isMeetup: boolean;
  meetupId: string;
}
const MeetupContext = createContext<IMeetupContext>({
  userMeetupStatus: { isPreviewed: false, isJoined: false },
  updateUserMeetupStatus: () => {},
  isMeetup: false,
  meetupId: "",
});

const MeetupContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [userMeetupStatus, setUserMeetupStatus] = React.useState<
    IMeetupContext["userMeetupStatus"]
  >({
    isPreviewed: false,
    isJoined: false,
  });
  const { idTokenString } = useAuthSession();
  const { tenant, meetup } = useParams();
  const isMeetup = meetup ? meetup !== "meetup" : false;
  //   if (!idTokenString) return children;

  const updateUserMeetupStatus = (
    value: IMeetupContext["userMeetupStatus"],
  ) => {
    setUserMeetupStatus(value);
  };

  return (
    <MeetupContext.Provider
      value={{
        userMeetupStatus,
        updateUserMeetupStatus,
        isMeetup,
        meetupId: isMeetup ? (meetup as string) : "",
      }}
    >
      {idTokenString ? (
        <MeetupProvider
          environment="development" // environment env will change based on current development
          configuration={{
            token: idTokenString,
            tenantId: (tenant as string) || "",
          }}
        >
          {children}
        </MeetupProvider>
      ) : (
        children
      )}
    </MeetupContext.Provider>
  );
};

export default MeetupContextProvider;

export const useMeetupContext = () => {
  return useContext(MeetupContext);
};
