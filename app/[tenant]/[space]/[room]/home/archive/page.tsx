"use client";

import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faFolder } from "@fortawesome/pro-light-svg-icons";
import { faArrowToTop } from "@fortawesome/pro-solid-svg-icons";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import React, { Fragment } from "react";
import styles from "./page.module.scss";

const ArchiveFilters = () => {
  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        spaceId: "home",
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Filters" />
      <section>
        <RadioButton options={["Hub Shelf", "All Shelves"]} />
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Shelf Name</th>
              <th>Flow</th>
              <th>Contents</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {data?.getAllSpaceArchives.map((shelf) => (
              <tr key={shelf._id}>
                <td>
                  <span className={styles["folder-icon"]}>
                    <Icon icon={faFolder} />
                  </span>
                  {shelf.archiveInfo.archiveName}
                </td>
                <td>
                  <span className={styles["flow-icon"]}>
                    <Icon icon={faArrowToTop} />
                  </span>
                </td>
                <td className={styles["contents-cell"]}>10</td>
                <td>
                  <div className={styles.avatar}>
                    <Avatar src={""} size={18} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Fragment>
  );
};

export default ArchiveFilters;
