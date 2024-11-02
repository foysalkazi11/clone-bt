"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";
import styles from "./page.module.scss";

import GroupStream from "./partials/groupStrem/GroupStream.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";

const Stream = ({ params, searchParams }: PageProps) => {
  // console.log({ params, searchParams });
  const profile = searchParams["profile"];
  //console.log({ profile });

  return (
    <>
      <Actionbar title="Stream" />
      <div className={styles.messagePanelContainer}>
        {profile ? <MessageThread /> : <GroupStream />}
      </div>
    </>
  );
};

export default Stream;
