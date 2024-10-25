"use client";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTools, faTrash } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import { GOOGLE_DRIVE, NOTION } from "data/apps";
import axios from "library/axios";
import React, { Fragment, useCallback, useState } from "react";

import styles from "./page.module.scss";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import useGoogleDrive from "hooks/api/apps/google-drive/useGoogleDrive";
import useNotion from "hooks/api/apps/notion/useNotion";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_ALL_INSTALLED_APPS,
  GET_RECOMMENDED_APPS,
  MODIFY_INSTALLED_APP,
} from "@graphql/apps.graphql";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";
import {
  ApplicationFragment,
  RecommendedAppsQuery,
} from "../../../../../../../types/server/graphql";
import { useRouter } from "next/navigation";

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
        <InstalledApps />
        <RecommendedApps />
      </section>
    </Fragment>
  );
};

const InstalledApps = () => {
  const { id } = useSpace();
  const { data } = useQuery(GET_ALL_INSTALLED_APPS, {
    variables: {
      input: {
        spaceId: id,
      },
    },
  });

  if (data?.getAllInstalledApps.length === 0) return null;

  return (
    <Fragment>
      <h4>{data?.getAllInstalledApps.length} Apps Installed</h4>
      <div className={styles.wrapper__apps}>
        {data?.getAllInstalledApps.map(({ appId: app, isTurnedOn }) => (
          <article key={app._id} className={styles.installed}>
            <img src={app.logo!} alt="" className={styles.installed__image} />
            <div className={styles.installed__content}>
              <h3>{app.name}</h3>
              <p>{app.description}</p>
              <div className={styles.installed__actions}>
                <span>
                  <IconButton icon={faTrash} />
                  <IconButton icon={faTools} />
                </span>
                <Togglebutton size={40} checked={isTurnedOn ?? false} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Fragment>
  );
};

const RecommendedApps = () => {
  const { id } = useSpace();
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const router = useRouter();
  const navigation = useNavigation();

  const { data } = useQuery(GET_RECOMMENDED_APPS, {
    variables: {
      input: {
        spaceId: id,
      },
    },
  });
  const [installApp] = useMutation(MODIFY_INSTALLED_APP);

  const onInstallApp = async (appId: string, app: ApplicationFragment) => {
    const response = await axios.get(`/${app.slug}/auth/url`, {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
    });
    const url = response.data.data.url;

    if (typeof window !== "undefined") {
      const width = 600;
      const height = 800;

      // Calculate the position for centering the popup
      const left = (screen.width - width) / 2;
      const top = (screen.height - height) / 2;

      // Construct the window features string
      const features = `width=${width},height=${height},top=${top},left=${left}`;

      sessionStorage.setItem("appSettingId", appId);

      const title = app.name;
      const popupWindow = window.open(url, title, features);

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
        popupWindow.onload = function () {
          // Access the document of the new window
          let body = popupWindow.document.body;

          // Get the size of the content
          let contentWidth = body.scrollWidth;
          let contentHeight = body.scrollHeight;

          // Resize the window based on content size
          popupWindow.resizeTo(contentWidth, contentHeight);
        };
      }
    }
  };

  const handlePopupMessage = useCallback(
    async (event: MessageEvent) => {
      const expectedOrigin = window.location.origin;
      if (event.origin === expectedOrigin) {
        const { type, success, data, error } = event.data as FrameMessage;
        if (!success) return console.log(error.message);
        if (type === "Google_Drive") {
          await installApp({
            variables: {
              input: {
                spaceId: id,
                appSettingId: sessionStorage.getItem("appSettingId")!,
                data: {
                  isInstalled: true,
                  isTurnedOn: true,
                  isAuthenticated: true,
                },
              },
            },
          });
          sessionStorage.removeItem("appSettingId");
          localStorage.setItem("drive_token", data.token);
          router.push(
            navigation.toSpace({
              page: routes.library.apps,
              extension: ["google-drive", "configure"],
            }),
          );
        }
      } else {
        console.error("Origin mismatch: Ignoring message");
      }
    },
    [id, installApp, navigation, router],
  );

  return (
    <Fragment>
      <h4>Recommended</h4>
      <div className={styles.wrapper__apps}>
        {data?.getAllRecommendedApps.map(({ _id, appId: app }) => (
          <article key={app._id} className={styles.recommended}>
            <img src={app.logo!} alt="" className={styles.recommended__image} />
            <div className={styles.recommended__content}>
              <h3>{app.name}</h3>
              <p>{app.description}</p>
              <div className={styles.recommended__actions}>
                <IconButton
                  icon={faPlus}
                  variant="secondary"
                  size={30}
                  onClick={() => onInstallApp(_id, app)}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Fragment>
  );
};

const GoogleDrive = () => {
  const onOpenDrive = useGoogleDrive();
  return (
    <Fragment>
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
    </Fragment>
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
