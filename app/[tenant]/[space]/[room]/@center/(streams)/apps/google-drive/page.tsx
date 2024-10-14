"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment, useEffect, useState } from "react";

import styles from "./page.module.scss";
import DataTable from "./partials/DataTable.component";
import { useUser } from "context/Auth.context";
import axios from "library/axios";
import { useTenant } from "context/Tenant.context";
import Breadcrumb from "app/[tenant]/[space]/[room]/apps/google-drive/partials/Breadcrumb";

interface GoogleDriveProps {
  searchParams: {
    folder: string;
  };
}
const GoogleDrive = ({ searchParams }: GoogleDriveProps) => {
  const { folder = "home" } = searchParams;
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const [files, setFiles] = useState([]);
  const [breadcrumbs, setBreadcrumbs] = useState([]);

  useEffect(() => {
    if (!folder || !token) return;
    axios
      .get(`drive/folders/${folder}?queryType=files&rootName=my-drive`, {
        headers: {
          Authorization: token,
          Tenant: tenant,
          "X-Service-Access-Token": localStorage.getItem("drive_token")!,
        },
      })
      .then((res) => {
        setFiles(res.data.data.file?.items);
        setBreadcrumbs(res.data.data.breadcrumbs);
      });
  }, [folder, tenant, token]);

  return (
    <Fragment>
      <Actionbar
        title={GOOGLE_DRIVE.name}
        image={GOOGLE_DRIVE.image}
        onBack={() => ""}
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
