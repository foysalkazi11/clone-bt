"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { Fragment, PropsWithChildren, useState } from "react";

import styles from "./layout.module.scss";
import BlogList from "@atomic/templates/blogs/BlogList.template";

const BlogDetailsLayout = ({ children }: PropsWithChildren) => {
  const [show, setShow] = useState(false);

  return (
    <Fragment>
      <div
        style={{ width: show ? "calc(50% - 10rem)" : "100%" }}
        className={styles.container}
      >
        {children}
      </div>
      <Panel
        width="33%"
        always
        direction="right"
        open={show}
        onToggle={() => setShow(!show)}
      >
        <BlogList />
      </Panel>
    </Fragment>
  );
};

export default BlogDetailsLayout;
