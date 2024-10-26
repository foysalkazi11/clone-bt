"use client";

import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";

import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisV, faPlus } from "@fortawesome/pro-regular-svg-icons";
import { faEnvelope } from "@fortawesome/pro-light-svg-icons";
import useAccounts, { Account } from "../hooks/useAccounts";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useGoogleDrive from "hooks/api/apps/google-drive/useGoogleDrive";
import useInstallApps from "../../hooks/useInstallApps";

const ConfigureApp = () => {
  const users = useAccounts();
  const navigation = useNavigation();
  return (
    <Fragment>
      <Actionbar
        hasSearch
        title="Configure App"
        onBack={() =>
          navigation.toSpace({
            page: routes.library.apps,
            extension: ["google-drive"],
          })
        }
      />
      <header className={styles.configure__header}>
        <img src={GOOGLE_DRIVE.image} alt="" />
        <h3>{GOOGLE_DRIVE.name}</h3>
        <p>6.17.20</p>
      </header>
      <Tabs
        centered
        ariaLabel="Configure App Tabs"
        tabs={[
          { label: "About", content: <About /> },
          { label: "Settings", content: <Settings users={users} /> },
          { label: "Access & Security", content: <Security /> },
        ]}
      />
    </Fragment>
  );
};

export default ConfigureApp;

const About = () => {
  return (
    <section className={styles.about}>
      <p>
        The Google Drive app brings Google&apos;s suite of productivity tools
        into BigTopa, streamlining file sharing and collaboration across your
        spaces.
      </p>
      <h5>Key Features:</h5>
      <ul>
        <li>Rich previews for Google Drive links in Streams and Shelves </li>
        <li>Built-in file viewer for Google Docs, Sheets, Slides, and more</li>
        <li>
          Sync Google Drive comments with BigTopa comments for files on Shelves
        </li>
        <li>Deploy at tenant or space level</li>
      </ul>
      <h5>Access and Control:</h5>
      <ul>
        <li>Stream: View access for all space/room members</li>
        <li>Shelf: Public, Private, or Secret with Edit/View permissions</li>
        <li>DM: Restricted to conversation participants</li>
        <li>
          Direct AC: File owners can modify access directly from links/viewer
        </li>
      </ul>
    </section>
  );
};

const Settings = (props: { users: Account[] }) => {
  const { users } = props;
  const onInstallGoogleDrive = useGoogleDrive();
  return (
    <section className={styles.settings}>
      <button className={styles.settings__add} onClick={onInstallGoogleDrive}>
        <Icon icon={faPlus} color="secondary" /> Add a Google Drive
      </button>
      <ul className={styles.settings__users}>
        {users.map((user) => (
          <li key={user.appId}>
            <h3>
              <Icon icon={faEnvelope} color="secondary" size={20} />{" "}
              {user.appId}
            </h3>
            <IconButton icon={faEllipsisV} />
          </li>
        ))}
      </ul>
    </section>
  );
};

const Security = () => {
  return (
    <div>
      <p>Security</p>
    </div>
  );
};
