"use client";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useLocalStorage from "hooks/utils/useLocalStorage";
import React, { PropsWithChildren, useEffect } from "react";
import styles from "./layout.module.scss";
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
  const isMd = useMediaQuery("md");
  return (
    <MeetupLayoutContext.Provider
      value={{
        setToolbarPosition: isMd ? () => {} : setToolbarPosition,
        toolbarPosition: isMd ? "Dock Bottom" : toolbarPosition,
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
