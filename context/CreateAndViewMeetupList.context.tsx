"use client";
import React, { useContext } from "react";

export type MeetupPanel =
  | "meetup"
  | "scheduleMeetup"
  | "createMeetupNow"
  | "scheduleMeetupDetailsView"
  | "adminStream";

type TCreateAndViewMeetupContext = {
  editMeetupId: string;
  userIdForAdminMessage: string;
  activeMeetupPanel: MeetupPanel;
  changePanel: (panel: MeetupPanel, editMeetupId?: string) => void;
  updateEditMeetupId: (meetupId: string, userId?: string) => void;
};

const CreateAndViewMeetupContext =
  React.createContext<TCreateAndViewMeetupContext>({
    editMeetupId: "",
    userIdForAdminMessage: "",
    activeMeetupPanel: "meetup",
    changePanel: () => {},
    updateEditMeetupId: () => {},
  });

export const CreateAndViewMeetupProvider = ({
  children,
}: React.PropsWithChildren) => {
  const [activeMeetupPanel, setActiveSchedulePanel] =
    React.useState<MeetupPanel>("meetup");
  const [editMeetupId, setEditMeetupId] = React.useState("");
  const [userIdForAdminMessage, setUserIdForAdminMessage] = React.useState("");

  const changePanel = React.useCallback(
    (panel: MeetupPanel, editMeetupId: string = "") => {
      setActiveSchedulePanel(panel);
      if (editMeetupId) {
        updateEditMeetupId(editMeetupId);
      }
    },
    [],
  );

  const updateEditMeetupId = (meetupId: string, userId: string = "") => {
    setEditMeetupId(meetupId);
    setUserIdForAdminMessage(userId);
  };

  return (
    <CreateAndViewMeetupContext.Provider
      value={{
        editMeetupId,
        userIdForAdminMessage,
        activeMeetupPanel,
        changePanel,
        updateEditMeetupId,
      }}
    >
      {children}
    </CreateAndViewMeetupContext.Provider>
  );
};

export const useCreateAndViewMeetupContext = () => {
  return useContext(CreateAndViewMeetupContext);
};
