"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";
import styles from "./page.module.scss";

import GroupStream from "./partials/groupStrem/GroupStream.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import TippyTooltip from "library/tippy";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";

const Stream = (props: PageProps) => {
  // console.log({ params, searchParams });
  const chatId = props?.searchParams["chatId"];
  //console.log({ profile });
  const [showStream, setShowStream] = React.useState(false);
  //<MessageThread />
  return (
    <>
      <Actionbar title="Stream">
        {chatId ? null : (
          <div className="flex ai-center mr-20">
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
