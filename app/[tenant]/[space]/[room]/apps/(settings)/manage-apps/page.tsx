"use client";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTools, faTrash } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import { GOOGLE_DRIVE, NOTION } from "data/apps";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import useGoogleDrive from "hooks/api/apps/google-drive/useGoogleDrive";
import useNotion from "hooks/api/apps/notion/useNotion";

const ManageApps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigation = useNavigation();
  return (
    <Fragment>
      <Actionbar
        hasSearch
        title="Manage Apps"
        onBack={() =>
          navigation.toSpace({
            page: routes.library.apps,
          })
        }
      >
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
      </Actionbar>
      <section className={styles.wrapper}>
        <h4>3 Apps Installed</h4>
        <div className={styles.wrapper__apps}>
          <InstalledApps />
        </div>
        <h4>Recommended</h4>
        <div className={styles.wrapper__apps}>
          <GoogleDrive />
          <Notion />
        </div>
      </section>
    </Fragment>
  );
};

const InstalledApps = () => {
  return (
    <article className={styles.installed}>
      <img
        src={GOOGLE_DRIVE.image}
        alt=""
        className={styles.installed__image}
      />
      <div className={styles.installed__content}>
        <h3>{GOOGLE_DRIVE.name}</h3>
        <p>{GOOGLE_DRIVE.description}</p>
        <div className={styles.installed__actions}>
          <span>
            <IconButton icon={faTrash} />
            <IconButton icon={faTools} />
          </span>
          <Togglebutton size={40} />
        </div>
      </div>
    </article>
  );
};

const GoogleDrive = () => {
  const onOpenDrive = useGoogleDrive();
  return (
    <article className={styles.recommended}>
      <img
        src={GOOGLE_DRIVE.image}
        alt=""
        className={styles.recommended__image}
      />
      <div className={styles.recommended__content}>
        <h3>{GOOGLE_DRIVE.name}</h3>
        <p>{GOOGLE_DRIVE.description}</p>
        <div className={styles.recommended__actions}>
          <IconButton
            icon={faPlus}
            variant="secondary"
            size={30}
            onClick={onOpenDrive}
          />
        </div>
      </div>
    </article>
  );
};

const Notion = () => {
  const onAddNotionAccount = useNotion();
  return (
    <article className={styles.recommended}>
      <img src={NOTION.image} alt="" className={styles.recommended__image} />
      <div className={styles.recommended__content}>
        <h3>{NOTION.name}</h3>
        <p>{NOTION.description}</p>
        <div className={styles.recommended__actions}>
          <IconButton
            icon={faPlus}
            variant="secondary"
            size={30}
            onClick={onAddNotionAccount}
          />
        </div>
      </div>
    </article>
  );
};

export default ManageApps;
