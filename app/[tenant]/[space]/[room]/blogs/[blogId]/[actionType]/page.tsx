"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";

const BlogPage = () => {
  return (
    <Fragment>
      <Actionbar title="Blog Settings">
        <IconButton />
      </Actionbar>
    </Fragment>
  );
};

export default BlogPage;
