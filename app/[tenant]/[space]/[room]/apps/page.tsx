"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useEffect, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import APPS, { IApp } from "data/apps";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { FileBundleSortEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import axios from "library/axios";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const AppsPage = ({ params }: { params: Params }) => {
  const navigation = useNavigation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const onOpenApps = async (app: IApp) => {
    const response = await axios.get("/drive/auth/url", {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
    });
    const url = response.data.authUrl;

    if (typeof window !== "undefined") {
      const width = 600;
      const height = 700;
      const left = (window.innerWidth - width) / 2;
      const top = (window.innerHeight - height) / 2;
      const popupWindow = window.open(
        url, // Assuming you have a page at /popup for the popup window
        "PopupWindow",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
      }
    }
  };

  const handlePopupMessage = (event: MessageEvent) => {
    const expectedOrigin = window.location.origin;
    if (event.origin === expectedOrigin) {
      const { success, data } = event.data as FrameMessage;
      if (success) {
        console.log(data.token);
        localStorage.setItem("drive_token", data.token);
        navigation.toSpace({
          page: routes.library.apps,
          extension: ["google-drive"],
        });
      }
    } else {
      console.error("Origin mismatch: Ignoring message");
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener("message", handlePopupMessage);
    };
  }, []);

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
