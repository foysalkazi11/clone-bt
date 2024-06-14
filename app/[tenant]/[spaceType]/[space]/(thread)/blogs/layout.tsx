"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { Fragment, PropsWithChildren } from "react";

import styles from "./layout.module.scss";
import BlogList from "@atomic/templates/blogs/BlogList.template";

import useSwipe from "library/swipeable";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

import { faMessagePen } from "@fortawesome/pro-light-svg-icons";

const BlogDetailsLayout = ({ children }: PropsWithChildren) => {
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
        width="33%"
        always
        direction="right"
        icon={faMessagePen}
        open={right}
        onToggle={() => toggle("right")}
      >
        <div style={{ height: "100%" }} {...rightPanel}>
          <BlogList />
        </div>
      </Panel>
    </Fragment>
  );
};

export default BlogDetailsLayout;

const getCenterWidth = (left: boolean, right: boolean, isMobile: boolean) => {
  if (isMobile) return { width: "100%" };
  if (left && right) {
    return { width: "50%" };
  } else if (left && !right) {
    return { width: "83%" };
  } else if (!left && right) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};
