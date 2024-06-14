"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import MessageList from "@atomic/templates/messages/MessageList.template";
import { faMessageDots } from "@fortawesome/pro-light-svg-icons";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React, { Fragment } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./layout.module.scss";
import useSwipe from "library/swipeable";

const MessageLayout = ({ children }: React.PropsWithChildren) => {
  const isMobile = useMediaQuery("md");
  const { left, right, toggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });

  return (
    <Fragment>
      <div
        style={getCenterWidth(left, right, isMobile)}
        className={styles.container}
        {...centerPanel}
      >
        {children}
      </div>
      <Panel
        width="40%"
        always
        icon={faMessageDots}
        direction="right"
        open={right}
        onToggle={() => toggle("right")}
      >
        <div style={{ height: "100%" }} {...rightPanel}>
          <MessageList />
        </div>
      </Panel>
    </Fragment>
  );
};

export default MessageLayout;
