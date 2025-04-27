"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisV, faPlus } from "@fortawesome/pro-regular-svg-icons";
import { faEnvelope, faTrash } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_APP_INFO, GET_APP_SETTINGS_ID } from "@graphql/apps.graphql";
import { ApplicationFragment } from "@type/graphql";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { addons } from "library/axios";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";
import useAccounts from "hooks/api/app/useAccounts";
import useInstallApps from "hooks/api/app/useInstallApps";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

const ConfigureApp = () => {
  const params = useParams();
  const navigation = useNavigation();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const [users, setUsers] = useAccounts({
    slug: params?.app as string,
  });
  const { data, loading } = useQuery(GET_APP_INFO, {
    variables: {
      slug: params?.app as string,
    },
  });

  const appData = data?.getApplicationBySlugForAdmin;
  if (!appData || loading) {
    return null;
  }

  return (
    <Fragment>
      <Actionbar
        hasSearch
        title="Configure App"
        onBack={() =>
          navigation.toSpace(
            {
              page: routes.library.apps,
              extension: [appData?.slug],
            },
            isRoom,
            isMeetup,
          )
        }
      />
      <header className={styles.configure__header}>
        <img src={appData.logo!} alt="" />
        <h3>{appData.name}</h3>
        <p>6.17.20</p>
      </header>
      <Tabs
        centered
        ariaLabel="Configure App Tabs"
        tabs={[
          { label: "About", content: <About {...appData} /> },
          {
            label: "Settings",
            content: (
              <Settings users={users} setUsers={setUsers} {...appData} />
            ),
          },
          { label: "Access & Security", content: <Security /> },
        ]}
      />
    </Fragment>
  );
};

export default ConfigureApp;

const About = (props: ApplicationFragment) => {
  const { description } = props;
  return (
    <section className={styles.about}>
      <p>{description}</p>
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

const Settings = (
  props: ApplicationFragment & {
    users: Account[];
    setUsers: Dispatch<Account[]>;
  },
) => {
  const { users, setUsers, _id, name, slug } = props;

  const { space, room, profile } = useParams<Params>();
  const { id, token, tenant } = useUser();

  const onInstallApp = useInstallApps((account) => {
    const alreadyExist = users.some(
      (user) => user.accountId === account.accountId,
    );
    console.log({ account, users, alreadyExist });
    if (users.find((user) => user.accountId === account.accountId)) return;
    setUsers((prev) => [...prev, account]);
  });

  const [getAppSettingsId] = useLazyQuery(GET_APP_SETTINGS_ID);

  const deleteAccount = async (accountId: string) => {
    await addons.delete("/app/account", {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
      data: {
        userId: id,
        accountId,
      },
    });
    setUsers((prev) => prev.filter((user) => user.accountId !== accountId));
  };

  const addAccount = async () => {
    const response = await getAppSettingsId({
      variables: {
        input: {
          appId: _id,
          context: {
            spaceId: space,
            roomId: room === "room" ? "" : room,
            chatId: profile,
          },
        },
      },
    });
    onInstallApp({
      id: response.data?.getApplicationSettingId!,
      name,
      slug,
    });
  };

  return (
    <section className={styles.settings}>
      <button className={styles.settings__add} onClick={addAccount}>
        <Icon icon={faPlus} color="secondary" /> Add a {name}
      </button>
      <ul className={styles.settings__users}>
        {users.map((user) => (
          <li key={user.accountId}>
            <h3>
              <Icon icon={faEnvelope} color="secondary" size={20} />
              <div>
                {user.appName}
                {user?.isExpired && <p>(Session Expired)</p>}
              </div>
            </h3>
            {user?.isExpired && (
              <button onClick={addAccount}>Reactivate</button>
            )}
            <Menu
              items={[
                {
                  title: "Remove",
                  icon: faTrash,
                  handler: () => deleteAccount(user.accountId),
                },
              ]}
            >
              <IconButton icon={faEllipsisV} />
            </Menu>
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
