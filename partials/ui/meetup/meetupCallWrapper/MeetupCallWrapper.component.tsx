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
import styles from "./MeetupCallWrapper.module.scss";
import { useMeetupContext } from "context/Meetup.context";
import MeetupDirectMeet from "@atomic/organism/Alert/MeetupDirectMeet.component";
import MeetupWhisperCall from "@atomic/organism/Alert/MeetupWhisperCall.component";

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
  const { userMeetupStatus, isMeetupShowInCenterPanel } = useMeetupContext();

  const containerClassName = React.useMemo(
    () => (isMeetup ? styles.meetup : ""),
    [isMeetup],
  );

  const directCallClassName = React.useMemo(
    () =>
      isMeetup
        ? "mx-0 md:mx-[3.125rem]"
        : "mx-0 md:mx-[3.125rem] border-l border-r border-[var(--border)] border-solid ",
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
  //pt-0 md:pt-[60px]
  return (
    <div
      className={`flex ${isMeetupShowInCenterPanel ? "pt-[var(--header)]" : "pt-0"}`}
    >
      <div className={` ${left && !isMd ? "w-[17%]" : "w-0"}`}></div>
      <div style={containerStyle} {...centerPanel} className={`relative`}>
        <section
          className={`${directCallClassName} absolute left-0 right-0 ${isMd ? "-top-[var(--header)]" : "top-0"}`}
        >
          <MeetupDirectMeet />
          <MeetupDirectCall />
          <MeetupWhisperCall />
        </section>
      </div>

      <div className={`${right && !isMd ? "w-[33%]" : "w-0"}`}></div>
    </div>
  );
};

export default DirectCallWrapper;
// md:pt-[${meetupDirectCall?.state?.callViewType === "Banner" ? "60px" : "0px"}]
