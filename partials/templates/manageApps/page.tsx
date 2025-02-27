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
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_ALL_INSTALLED_APPS,
  GET_RECOMMENDED_APPS,
  MODIFY_INSTALLED_APP,
  UNINSTALL_APPS,
} from "@graphql/apps.graphql";

import { useSpace } from "context/Space.context";
import { InstalledAppsQuery } from "@type/graphql";
import Link from "next/link";
import useInstallApps from "hooks/api/app/useInstallApps";
import { useParams } from "next/navigation";

const ManageApps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigation = useNavigation();
  const params = useParams();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  return (
    <Fragment>
      <Actionbar
        hasSearch
        title="Manage Apps"
        onBack={() =>
          navigation.toSpace(
            {
              page: routes.library.apps,
            },
            isRoom,
            isMeetup,
          )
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

  const navigate = useNavigation();
  const params = useParams();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const [modifyApp] = useMutation(MODIFY_INSTALLED_APP);
  const [uninstallApp] = useMutation(UNINSTALL_APPS, {
    refetchQueries: [GET_ALL_INSTALLED_APPS, GET_RECOMMENDED_APPS],
  });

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

  const onDeleteApp = (appSettingId: string) => {
    uninstallApp({
      variables: {
        appSettingId: appSettingId,
      },
      update: (cache) => {
        cache.modify({
          id: `ApplicationSetting:${appSettingId}`,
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
                data?.getAllInstalledApps.filter(
                  (app) => app._id !== appSettingId,
                ) || [],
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
                    <Link
                      href={navigate.toSpace(
                        {
                          page: routes.library.apps,
                          extension: [app.slug, "configure"],
                        },
                        isRoom,
                        isMeetup,
                      )}
                    >
                      <IconButton icon={faTools} />
                    </Link>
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

export default ManageApps;
