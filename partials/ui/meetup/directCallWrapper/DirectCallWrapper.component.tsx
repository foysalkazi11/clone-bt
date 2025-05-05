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
import styles from "./DirectCallWrapper.module.scss";
import { useMeetupContext } from "context/Meetup.context";

const DirectCallWrapper = (props: React.PropsWithChildren) => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const params = useParams();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const isLg = useMediaQuery("lg");
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const { userMeetupStatus, meetupDirectCall } = useMeetupContext();

  const containerClassName = React.useMemo(
    () => (isMeetup ? styles.meetup : ""),
    [isMeetup],
  );

  const directCallClassName = React.useMemo(
    () =>
      isMeetup
        ? ""
        : "mx-0 md:mx-[3.125rem] border-l border-r border-[var(--border)] border-solid",
    [isMeetup],
  );

  const containerStyle: React.CSSProperties = React.useMemo(
    () =>
      isMeetup
        ? userMeetupStatus?.isJoined
          ? getCenterWidthForMeetup(left, right, isMd, isLg)
          : { width: "100%" }
        : getCenterWidth(left, right, isMd),
    [isLg, isMd, isMeetup, left, right, userMeetupStatus?.isJoined],
  );

  return (
    <div
      className={`flex pt-0 md:pt-[${meetupDirectCall?.state?.callViewType !== "Banner" ? "60px" : "0px"}]`}
    >
      <div className={` ${left ? "w-[17%]" : "w-0"}`}></div>
      <div
        style={containerStyle}
        {...centerPanel}
        className={`${containerClassName} 
        `}
      >
        <section className={directCallClassName}>
          <MeetupDirectCall />
        </section>
      </div>

      <div className={` ${right ? "w-[33%]" : "w-0"}`}></div>
    </div>
  );
};

export default DirectCallWrapper;
// md:pt-[${meetupDirectCall?.state?.callViewType === "Banner" ? "60px" : "0px"}]
