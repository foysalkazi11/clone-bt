"use client";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";
import styles from "./page.module.scss";

const Stream = ({ params }: PageProps) => {
  // console.log({ params });

  return (
    <React.Fragment>
      <Actionbar title="Stream" />
      <div className={styles.streamContainer}>
        <div className={styles.streamContainer__container}></div>
        <div className={styles.streamContainer__messageBox}>
          <MessageForm onClick={() => {}} />
        </div>
      </div>
    </React.Fragment>
  );
};

export default Stream;
