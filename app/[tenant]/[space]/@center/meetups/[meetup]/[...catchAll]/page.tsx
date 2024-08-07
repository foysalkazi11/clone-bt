"use client";
import React, { Fragment, useMemo, useState } from "react";
import styles from "./page.module.scss";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { LIBRARY_MENU_FOR_MEETUP, SETTINGS_MENU_FOR_MEETUP } from "data/menu";
import Toolbar from "./tools/Toolbar.component";

const MeetupLayout = ({ children }: any) => {
  return (
    <Fragment>
      <div className={styles.meetupContainer}>
        <div className={styles.meetupContainer__meetup}>
          <Toolbar />
        </div>
      </div>
    </Fragment>
  );
};

export default MeetupLayout;
