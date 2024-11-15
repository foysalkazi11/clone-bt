"use client";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTools, faTrash } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import { GOOGLE_DRIVE, NOTION } from "data/apps";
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
import useInstallApps from "../[app]/hooks/useInstallApps";
import { InstalledAppsQuery } from "@type/graphql";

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
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
      >
        {/* <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        /> */}
      </Actionbar>
      <section className={styles.wrapper}>
        <InstalledApps />
        <RecommendedApps />
      </section>
    </Fragment>
  );
};

type App = InstalledAppsQuery["getAllInstalledApps"][number];
const InstalledApps = () => {
  const { id } = useSpace();
  const { data } = useQuery(GET_ALL_INSTALLED_APPS, {
    variables: {
      input: {
        spaceId: id,
      },
    },
  });
  const [modifyApp] = useMutation(MODIFY_INSTALLED_APP);

  if (data?.getAllInstalledApps.length === 0) return null;

  const onToggleActive = (isOn: boolean, appId: string, installedApp: App) => {
    modifyApp({
      variables: {
        input: {
          appSettingId: appId,
          spaceId: id,
          data: {
            isTurnedOn: isOn,
          },
        },
      },
      update: (cache) => {
        cache.modify({
          id: `ApplicationSetting:${appId}`,
          fields: {
            isTurnedOn: () => isOn,
          },
        });
        cache.updateQuery(
          {
            query: GET_ALL_INSTALLED_APPS,
            variables: {
              input: {
                spaceId: id,
                filterOnlyActiveOnes: true,
              },
            },
          },
          (data) => {
            if (!data) return;
            let newApps: App[] = [];
            if (isOn) {
              newApps = [...data?.getAllInstalledApps, installedApp];
            } else {
              newApps = data?.getAllInstalledApps.filter(
                (app) => app._id !== appId,
              );
            }
            return {
              ...data,
              getAllInstalledApps: newApps,
            };
          },
        );
      },
    });
  };

  const onDeleteApp = (appId: string) => {
    modifyApp({
      variables: {
        input: {
          appSettingId: appId,
          spaceId: id,
          data: {
            isTurnedOn: false,
            isInstalled: false,
          },
        },
      },
      update: (cache) => {
        cache.modify({
          id: `ApplicationSetting:${appId}`,
          fields: {
            isTurnedOn: () => false,
            isInstalled: () => false,
          },
        });
        cache.updateQuery(
          {
            query: GET_ALL_INSTALLED_APPS,
            variables: {
              input: {
                spaceId: id,
                filterOnlyActiveOnes: true,
              },
            },
          },
          (data) => {
            return {
              ...data,
              getAllInstalledApps:
                data?.getAllInstalledApps.filter((app) => app._id !== appId) ||
                [],
            };
          },
        );
        cache.updateQuery(
          {
            query: GET_ALL_INSTALLED_APPS,
            variables: {
              input: {
                spaceId: id,
              },
            },
          },
          (data) => {
            return {
              ...data,
              getAllInstalledApps:
                data?.getAllInstalledApps.filter((app) => app._id !== appId) ||
                [],
            };
          },
        );
      },
    });
  };

  return (
    <Fragment>
      <h4>{data?.getAllInstalledApps.length} Apps Installed</h4>
      <div className={styles.wrapper__apps}>
        {data?.getAllInstalledApps.map((installedApp) => {
          const { _id, appId: app, isTurnedOn } = installedApp;
          return (
            <article key={app._id} className={styles.installed}>
              <img
                src={app?.logo!}
                alt=""
                className={styles.installed__image}
              />
              <div className={styles.installed__content}>
                <h3>{app.name}</h3>
                <p>{app.description}</p>
                <div className={styles.installed__actions}>
                  <span>
                    <IconButton
                      icon={faTrash}
                      onClick={() => onDeleteApp(_id)}
                    />
                    <IconButton icon={faTools} />
                  </span>
                  <Togglebutton
                    size={40}
                    checked={isTurnedOn || false}
                    onChange={(e) =>
                      onToggleActive(e.target.checked, _id, installedApp)
                    }
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Fragment>
  );
};

const RecommendedApps = () => {
  const { id } = useSpace();
  const { data } = useQuery(GET_RECOMMENDED_APPS, {
    variables: {
      input: {
        spaceId: id,
      },
    },
  });

  const onInstallApp = useInstallApps();

  return (
    <Fragment>
      <h4>Recommended</h4>
      <div className={styles.wrapper__apps}>
        {data?.getAllRecommendedApps.map(({ _id, appId: app, isTurnedOn }) => (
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
                  disabled={isTurnedOn || false}
                  onClick={() =>
                    onInstallApp({
                      id: _id,
                      name: app.name,
                      slug: app.slug,
                    })
                  }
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
