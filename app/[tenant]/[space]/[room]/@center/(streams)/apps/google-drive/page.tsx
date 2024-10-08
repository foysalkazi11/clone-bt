"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";

import styles from "./page.module.scss";
import DataTable from "./partials/DataTable.component";
import { useParams } from "next/navigation";

const GoogleDrive = () => {
  const { folderId } = useParams();
  return (
    <Fragment>
      <Actionbar
        title={GOOGLE_DRIVE.name}
        image={GOOGLE_DRIVE.image}
        onBack={() => ""}
      >
        <IconButton icon={faSearch} variant="outline" />
      </Actionbar>
      {/* <div className={styles.table__details}>
        <DataTable url={`http://localhost:8000/listFilesFF/${folderId}`} />
      </div> */}
    </Fragment>
  );
};

export default GoogleDrive;
