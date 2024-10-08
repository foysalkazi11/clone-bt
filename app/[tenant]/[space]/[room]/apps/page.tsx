"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import APPS, { IApp } from "data/apps";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { FileBundleSortEnum } from "@type/graphql";
import axios from "axios";
import { useUser } from "context/Auth.context";

const AppsPage = ({ params }: { params: Params }) => {
  const { token } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const onOpenApps = async (app: IApp) => {
    // Store Tenant
    sessionStorage.setItem(
      `${app.name.toLocaleLowerCase()}_redirected_from`,
      params.tenant,
    );

    const response = await axios.get(
      "http://localhost:3001/api/v1/drive/auth/url",
      {
        headers: {
          Authorization: token,
        },
      },
    );
    const url = response.data.authUrl;

    // Open App
    const width = 600;
    const height = 700;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    window.open(
      url,
      "_blank",
      `width=${width},height=${height},top=${top},left=${left},noopener,noreferrer`,
    );
  };
  return (
    <Fragment>
      <Actionbar hasSearch title="Apps">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
        <IconButton icon={faPlus} />
      </Actionbar>
      <section className={styles.container}>
        <header className={styles.actions}>
          <span>3 Active Apps</span>
          <SortBy sortBy={sortBy} onChange={setSortBy} />
        </header>
        <div className={styles.apps}>
          {APPS.map((app) => (
            <button
              key={app.name}
              className={styles.apps__item}
              onClick={() => onOpenApps(app)}
            >
              <div className={styles.apps__image}>
                <img src={app.image} alt={app.name} />
              </div>
              <p>{app.name}</p>
            </button>
          ))}
        </div>
      </section>
    </Fragment>
  );
};

export default AppsPage;
