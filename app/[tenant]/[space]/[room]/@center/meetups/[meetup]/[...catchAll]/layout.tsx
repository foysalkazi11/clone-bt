"use client";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useLocalStorage from "hooks/utils/useLocalStorage";
import React, { PropsWithChildren, useEffect, useState } from "react";
import styles from "./layout.module.scss";
export type ToolbarPositionType = "Show - Hide" | "Dock Top" | "Dock Bottom";
export type MeetupParticipantLayout =
  | "normal"
  | "screenShare"
  | "presenter"
  | "focus"
  | "fullScreenShare";

type ShowHideTilesState = {
  hidMe?: boolean;
  hideAll?: boolean;
  hideVideoTilesOnly?: boolean;
  float?: boolean;
};

export const showHideTilesDefaultValue: ShowHideTilesState = {
  hidMe: false,
  hideAll: false,
  hideVideoTilesOnly: false,
  float: false,
};

export type MeetupLayoutContentProps = {
  toolbarPosition: ToolbarPositionType;
  setToolbarPosition: React.Dispatch<React.SetStateAction<ToolbarPositionType>>;
  meetupParticipantLayout: MeetupParticipantLayout;
  setMeetupParticipantLayout: React.Dispatch<
    React.SetStateAction<MeetupParticipantLayout>
  >;
  showHideTilesState: ShowHideTilesState;
  setShowHideTileState: React.Dispatch<
    React.SetStateAction<ShowHideTilesState>
  >;
};

const MeetupLayoutContext = React.createContext<MeetupLayoutContentProps>({
  setToolbarPosition: () => {},
  toolbarPosition: "Show - Hide",
  meetupParticipantLayout: "normal",
  setMeetupParticipantLayout: () => {},
  showHideTilesState: showHideTilesDefaultValue,
  setShowHideTileState: () => {},
});

const MeetupLayoutContainer = (props: PropsWithChildren<{ params: any }>) => {
  const { children } = props;
  const [toolbarPosition, setToolbarPosition] =
    useLocalStorage<ToolbarPositionType>("toolbarPosition", "Show - Hide");
  const [meetupParticipantLayout, setMeetupParticipantLayout] =
    useState<MeetupParticipantLayout>("normal");
  const [showHideTilesState, setShowHideTileState] =
    React.useState<ShowHideTilesState>(showHideTilesDefaultValue);
  const isMd = useMediaQuery("md");
  return (
    <MeetupLayoutContext.Provider
      value={{
        setToolbarPosition: isMd ? () => {} : setToolbarPosition,
        toolbarPosition: isMd ? "Dock Bottom" : toolbarPosition,
        setMeetupParticipantLayout,
        meetupParticipantLayout,
        showHideTilesState,
        setShowHideTileState,
      }}
    >
      {children}
    </MeetupLayoutContext.Provider>
  );
};

export default MeetupLayoutContainer;

export const useMeetupLayout = () => {
  return React.useContext(MeetupLayoutContext);
};
