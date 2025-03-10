"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGridRound2Plus, faPlus } from "@fortawesome/pro-regular-svg-icons";
import APPS from "data/apps";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { FileBundleSortEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { GET_ALL_INSTALLED_APPS } from "@graphql/apps.graphql";
import { faAdd } from "@fortawesome/pro-solid-svg-icons";
import { useRouter } from "next/navigation";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const AppsPage = ({ params }: { params: Params }) => {
  const router = useRouter();
  const { closePanel } = usePanel();
  const isMd = useMediaQuery("md");
  const navigation = useNavigation();
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;

  const { data } = useQuery(GET_ALL_INSTALLED_APPS, {
    variables: {
      input: {
        spaceId: params.space,
        filterOnlyActiveOnes: true,
      },
    },
    fetchPolicy: "network-only",
  });

  return (
    <Fragment>
      <Actionbar title="Apps">
        <Link
          href={navigation.toSpace(
            {
              page: routes.library.apps,
              extension: ["manage-apps"],
            },
            isRoom,
            isMeetup,
          )}
        >
          <IconButton icon={faAdd} variant="outline" className="mr-1" />
        </Link>
        {/* <Menu
          items={[
            {
              title: "Manage Apps",
              icon: faGridRound2Plus,
              url: navigation.toSpace({
                page: routes.library.apps,
                extension: ["manage-apps"],
              }),
            },
          ]}
        >
          <IconButton icon={faEllipsisV} variant="outline" className="mr-1" />
        </Menu> */}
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
              href={navigation.toSpace(
                {
                  page: routes.library.apps,
                  extension: [app.slug],
                },
                isRoom,
                isMeetup,
              )}
              onClick={() => {
                if (isMd) {
                  closePanel("right");
                }
              }}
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
