"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import React, { useEffect } from "react";

import styles from "./page.module.scss";
import useNavigation from "hooks/useNavigation";
import { usePanel } from "context/Panel.context";

const Meet = () => {
  const { toggle } = usePanel();

  // useEffect(() => {
  //   toggle("left");
  //   return () => {
  //     toggle("left");
  //   };
  // }, []);

  return (
    <div className={styles.stream}>
      <Actionbar title="Streams"></Actionbar>
      <MessageThread />
    </div>
  );
};

export default Meet;
