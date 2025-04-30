"use client";
import MeetupDirectCall from "@atomic/organism/Alert/MeetupDirectCall.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import getCenterWidth, {
  getCenterWidthForMeetup,
} from "utils/ui/getCenterWidth";
import React from "react";
import { useParams } from "next/navigation";
import styles from "./layout.module.scss";

const CenterLayout = (props: React.PropsWithChildren) => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const params = useParams();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const isLg = useMediaQuery("lg");
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;

  const containerClassName = React.useMemo(
    () => (isMeetup ? styles.meetup : "pt-[3.75rem]"),
    [isMeetup],
  );

  const directCallClassName = React.useMemo(
    () =>
      isMeetup
        ? ""
        : "mx-0 md:mx-[3.125rem] border-l border-r border-[var(--border)] border-solid",
    [isMeetup],
  );

  return (
    <div
      style={
        isMeetup
          ? getCenterWidthForMeetup(left, right, isMd, isLg)
          : getCenterWidth(left, right, isMd)
      }
      {...centerPanel}
      className={containerClassName}
    >
      <div className={directCallClassName}>
        <MeetupDirectCall />
      </div>

      {props.children}
    </div>
  );
};

export default CenterLayout;
