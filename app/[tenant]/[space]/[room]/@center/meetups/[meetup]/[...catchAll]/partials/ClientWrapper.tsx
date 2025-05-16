"use client";
import React from "react";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import { usePathname } from "next/navigation";
import { useUser } from "context/Auth.context";
import styles from "../page.module.scss";
import { getCenterWidthForMeetup } from "utils/ui/getCenterWidth";

interface ClientWrapperProps {
  children: React.ReactNode;
  isMeetupHide: boolean;
}

const ClientWrapper = ({ children, isMeetupHide }: ClientWrapperProps) => {
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle } = usePanel();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const pathName = usePathname();
  const { tenant, token } = useUser();

  return (
    <div
      style={getCenterWidthForMeetup(left, right, isMd, isLg)}
      {...centerPanel}
      className={`${styles.meetup}`}
    >
      {children}
    </div>
  );
};

export default ClientWrapper;
