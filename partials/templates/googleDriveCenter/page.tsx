"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment, use, useEffect, useState } from "react";

import styles from "./page.module.scss";
import DataTable from "./partials/DataTable.component";
import { useUser } from "context/Auth.context";
import { addons } from "library/axios";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { toastError } from "library/toast";
import Breadcrumb from "@atomic/templates/google-drive/partials/Breadcrumb";

interface GoogleDriveProps {
  searchParams: {
    folder: string;
    email: string;
  };
}
const GoogleDrive = (props: AppPageProps) => {
  const searchParams = props.searchParams != null ? use(props.searchParams) : ({} as { folder?: string; email?: string });
  const params = props.params != null ? use(props.params) : ({} as Params);
  const { folder = "home", email } = searchParams;
  const { token } = useUser();
  const { slug: tenant } = useTenant();
  const navigation = useNavigation();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const [files, setFiles] = useState([]);
  const [breadcrumbs, setBreadcrumbs] = useState([]);

  useEffect(() => {
    if (!folder || !token || !email || !tenant) return;
    addons
      .get(`google-drive/folders/${folder}?queryType=files&rootName=home`, {
        headers: {
          Authorization: token,
          Tenant: tenant,
          "x-service-account-id": email,
        },
      })
      .then((res) => {
        setFiles(res.data.data.file?.items);
        setBreadcrumbs(res.data.data.breadcrumbs);
      })
      .catch((err) => {
        toastError(`Problem with ${email} | ${err.message}`, {
          autoClose: 5000,
        });
      });
  }, [email, folder, tenant, token]);

  return (
    <Fragment>
      <Actionbar
        title={GOOGLE_DRIVE.name}
        image={GOOGLE_DRIVE.image}
        onBack={() =>
          navigation.toSpace({ page: routes.library.apps }, isRoom, isMeetup)
        }
      >
        <IconButton icon={faSearch} variant="outline" />
      </Actionbar>
      <div className={styles.table__details}>
        <Breadcrumb breadcrumbs={breadcrumbs} />
        <DataTable files={files} />
      </div>
    </Fragment>
  );
};

export default GoogleDrive;
