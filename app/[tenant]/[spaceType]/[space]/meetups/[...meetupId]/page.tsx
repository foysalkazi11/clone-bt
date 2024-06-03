"use client";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { faCameraWeb } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";

const SingleMeetup = ({ params, searchParams }: PageProps) => {
  return (
    <Fragment>
      <AdminWrapper>
        <AdminHeader
          //   onClose={() => router.push(participants)}
          middleIcon={faCameraWeb}
          middleText="Meetup"
        />
        <div className={styles.meetupContainer}>
          <div className={styles.meetupContainer__meetup}>
            <Toolbar />
          </div>
        </div>
      </AdminWrapper>
    </Fragment>
  );
};

export default SingleMeetup;
