"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faGear, faPlus } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment, useState } from "react";
import DynamicTreeView from "./partials/Treeview";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";

import styles from "./page.module.scss";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Link from "next/link";
import useAccounts from "hooks/api/app/useAccounts";

const GoogleDrivePanel = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const navigation = useNavigation();
  const params = useParams();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const configurePage = navigation.toSpace(
    {
      page: routes.library.apps,
      extension: ["google-drive", "configure"],
    },
    isRoom,
    isMeetup,
  );

  const onChangeAccount = (email: string) => {
    setEmail(email);

    router.push(
      navigation.toSpace(
        {
          page: routes.library.apps,
          extension: ["google-drive"],
          queryParams: { email },
          keepContext: true,
        },
        isRoom,
        isMeetup,
      ),
    );
  };

  const [users] = useAccounts({
    slug: GOOGLE_DRIVE.id,
    onCompleted: (accounts) => {
      if (accounts.length === 0) return router.push(configurePage);
      if (accounts[0].isExpired) return router.push(configurePage);
      onChangeAccount(accounts[0].accountId);
    },
  });

  return (
    <Fragment>
      <Actionbar
        title={GOOGLE_DRIVE.name}
        image={GOOGLE_DRIVE.image}
        onBack={() =>
          navigation.toSpace({ page: routes.library.apps }, isRoom, isMeetup)
        }
      >
        <Link href={configurePage}>
          <IconButton icon={faGear} variant="outline" />
        </Link>
      </Actionbar>
      <section className={styles.wrapper}>
        <Dropdown
          className="mb-30 mt-10"
          label="Select Drive"
          value={email}
          onChange={(e) => onChangeAccount(e.target.value)}
          options={users.map((user) => ({
            id: user.appName,
            value: user.accountId,
          }))}
        />
        <hr />
        <DynamicTreeView email={email} />
      </section>
    </Fragment>
  );
};

export default GoogleDrivePanel;
