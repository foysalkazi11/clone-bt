"use client";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useLocalStorage from "hooks/utils/useLocalStorage";
import React, { PropsWithChildren, useEffect, useState } from "react";
import styles from "./layout.module.scss";
import { usePathname } from "next/navigation";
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
  showVideoTilesOnly?: boolean;
  float?: boolean;
};

export const showHideTilesDefaultValue: ShowHideTilesState = {
  hidMe: false,
  hideAll: false,
  showVideoTilesOnly: false,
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
  isArchivePage: boolean;
  isShelfDetailsPage: boolean;
  isGoogleDrivePage: boolean;
  isNotionPage: boolean;
  isMeetupHide: boolean;
};

const meetupLayoutContentDefaultData: MeetupLayoutContentProps = {
  setToolbarPosition: () => {},
  toolbarPosition: "Show - Hide",
  meetupParticipantLayout: "normal",
  setMeetupParticipantLayout: () => {},
  showHideTilesState: showHideTilesDefaultValue,
  setShowHideTileState: () => {},
  isArchivePage: false,
  isShelfDetailsPage: false,
  isGoogleDrivePage: false,
  isNotionPage: false,
  isMeetupHide: false,
};

const MeetupLayoutContext = React.createContext<MeetupLayoutContentProps>(
  meetupLayoutContentDefaultData,
);

const MeetupLayoutContainer = (props: PropsWithChildren<{ params: any }>) => {
  const { children } = props;
  const [toolbarPosition, setToolbarPosition] =
    useLocalStorage<ToolbarPositionType>("toolbarPosition", "Show - Hide");
  const [meetupParticipantLayout, setMeetupParticipantLayout] =
    useState<MeetupParticipantLayout>("normal");
  const [showHideTilesState, setShowHideTileState] =
    React.useState<ShowHideTilesState>(showHideTilesDefaultValue);
  const isMd = useMediaQuery("md");
  const pathName = usePathname();
  const isArchivePage = React.useMemo(
    () => pathName.includes("archive"),
    [pathName],
  );
  const isShelfDetailsPage = React.useMemo(
    () => pathName.includes("shelves") && pathName.includes("media"),
    [pathName],
  );
  const isGoogleDrivePage = pathName.includes("/apps/google-drive");
  const isNotionPage = pathName.includes("apps/notion");

  const isMeetupHide = React.useMemo(
    () =>
      isArchivePage || isShelfDetailsPage || isGoogleDrivePage || isNotionPage,
    [isArchivePage, isGoogleDrivePage, isNotionPage, isShelfDetailsPage],
  );

  return (
    <MeetupLayoutContext.Provider
      value={{
        setToolbarPosition: isMd ? () => {} : setToolbarPosition,
        toolbarPosition: isMd ? "Dock Bottom" : toolbarPosition,
        setMeetupParticipantLayout,
        meetupParticipantLayout,
        showHideTilesState,
        setShowHideTileState,
        isArchivePage,
        isShelfDetailsPage,
        isGoogleDrivePage,
        isNotionPage,
        isMeetupHide,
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
