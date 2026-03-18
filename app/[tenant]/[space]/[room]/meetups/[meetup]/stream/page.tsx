"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";
import styles from "./page.module.scss";

import GroupStream from "./partials/groupStrem/GroupStream.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import TippyTooltip from "library/tippy";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { useMeetupContext } from "context/Meetup.context";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useSearchParams } from "next/navigation";

const Stream = () => {
  const searchParams = useSearchParams();
  const chatId = searchParams.get("chatId");
  //console.log({ profile });
  const [showStream, setShowStream] = React.useState(false);
  //<MessageThread />
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  return (
    <>
      <Actionbar title="Stream">
        {chatId ||
        currentMeetup?.type === AVMeetupType.ScheduledMeeting ? null : (
          <div className="flex items-center mr-5">
            <TippyTooltip content="Show Stream">
              <span>
                <Togglebutton
                  onChange={(e) => {
                    setShowStream(e.target.checked);
                  }}
                />
              </span>
            </TippyTooltip>
          </div>
        )}
      </Actionbar>

      <div className={styles.messagePanelContainer}>
        {chatId ? (
          <MessageThread />
        ) : showStream ? (
          <SpaceThread showBanner={false} showThreadHeader={false} />
        ) : (
          <GroupStream />
        )}
      </div>
    </>
  );
};

export default Stream;
