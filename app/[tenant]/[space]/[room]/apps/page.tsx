"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import APPS from "data/apps";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { FileBundleSortEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { GET_ALL_INSTALLED_APPS } from "@graphql/apps.graphql";

const AppsPage = ({ params }: { params: Params }) => {
  const navigation = useNavigation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const { data } = useQuery(GET_ALL_INSTALLED_APPS, {
    variables: {
      input: {
        spaceId: params.space,
        filterOnlyActiveOnes: true,
      },
    },
  });

  return (
    <Fragment>
      <Actionbar hasSearch title="Apps">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
        <Link
          href={navigation.toSpace({
            page: routes.library.apps,
            extension: ["manage-apps"],
          })}
        >
          <IconButton icon={faPlus} />
        </Link>
      </Actionbar>
      <section className={styles.container}>
        <header className={styles.actions}>
          <span>{data?.getAllInstalledApps.length || 0} Active Apps</span>
          <SortBy sortBy={sortBy} onChange={setSortBy} />
        </header>
        <div className={styles.apps}>
          {data?.getAllInstalledApps.map(({ appId: app }) => (
            <Link
              key={app._id}
              className={styles.apps__item}
              href={navigation.toSpace({
                page: routes.library.apps,
                extension: [app.redirect_url!],
              })}
            >
              <div className={styles.apps__image}>
                <img src={app.logo!} alt={app.name} />
              </div>
              <p>{app.name}</p>
            </Link>
          ))}
        </div>
      </section>
    </Fragment>
  );
};

export default AppsPage;
