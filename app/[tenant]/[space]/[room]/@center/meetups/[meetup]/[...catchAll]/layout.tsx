"use client";
import useLocalStorage from "hooks/utils/useLocalStorage";
import React, { PropsWithChildren, useEffect } from "react";
export type ToolbarPositionType = "Show - Hide" | "Dock Top" | "Dock Bottom";
export type MeetupLayoutContentProps = {
  toolbarPosition: ToolbarPositionType;
  setToolbarPosition: React.Dispatch<React.SetStateAction<ToolbarPositionType>>;
};

const MeetupLayoutContext = React.createContext<MeetupLayoutContentProps>({
  setToolbarPosition: () => {},
  toolbarPosition: "Show - Hide",
});

const MeetupLayoutContainer = (props: PropsWithChildren<{ params: any }>) => {
  const { children } = props;
  const [toolbarPosition, setToolbarPosition] =
    useLocalStorage<ToolbarPositionType>("toolbarPosition", "Show - Hide");

  return (
    <MeetupLayoutContext.Provider
      value={{ setToolbarPosition, toolbarPosition }}
    >
      {children}
    </MeetupLayoutContext.Provider>
  );
};

export default MeetupLayoutContainer;

export const useMeetupLayout = () => {
  return React.useContext(MeetupLayoutContext);
};
