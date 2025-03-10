"use client";

import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faFolders, faPlus } from "@fortawesome/pro-solid-svg-icons";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import { ArchiveTypeEnum } from "@type/graphql";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { FlowDict } from "data/shelf";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import MediaDetails from "@atomic/pages/archive/details/page";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePanel } from "context/Panel.context";

const HomeArchive = (props: PageProps) => {
  const searchparams = useSearchParams();
  const panelType = searchparams.get("panel");
  const mediaId = searchparams.get("media");

  if (panelType === "comments") return <MediaDetails {...props} />;
  return <ArchiveFilters />;
};

const ArchiveFilters = () => {
  const { slug } = useTenant();
  const navigate = useNavigation();
  const params = useParams<{ archiveId: string }>();
  const activeArchiveId = params.archiveId;
  const isMobile = useMediaQuery("md");
  const { closePanel } = usePanel();
  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        spaceId: "home",
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Shelves">
        <IconButton icon={faPlus} variant="outline" />
      </Actionbar>
      <section className="py-8 px-4 lg:py-10 lg:px-8">
        {/* <RadioButton
          options={SHELVE_TYPE}
          selected={shelveType}
          onChange={(e) => {
            router.push(
              `?shelveType=${e.target.value}&archiveId=${activeArchiveId || null}`,
            );
          }}
          className="mb-5"
        /> */}
        <table className={styles.table}>
          <thead>
            <th>
              <span className="px-2 bg-white">Shelf Name</span>
            </th>
            <th>
              <span className="px-2 bg-white">Flow</span>
            </th>
            <th>
              <span className="px-2 bg-white">Content</span>
            </th>
            <th>
              <span className="px-2 bg-white">Owner</span>
            </th>
          </thead>
          <tbody>
            {data?.getAllSpaceArchives.map((shelf) => (
              <tr
                key={shelf._id}
                className={
                  shelf._id === activeArchiveId ? styles.row_active : ""
                }
                onClick={() => {
                  navigate.push(
                    navigate.toSpace({
                      keepContext: true,
                      page: routes.library.shelves,
                      extension: [shelf._id],
                    }),
                  );
                  if (isMobile) {
                    closePanel("right");
                  }
                }}
              >
                <td>
                  <span className={styles["folder-icon"]}>
                    <Icon
                      className={styles.link__icon}
                      icon={
                        shelf.archiveInfo.archiveType === ArchiveTypeEnum.NoFlow
                          ? faFolders
                          : shelf.isSourceVersion
                            ? faSourceShelf
                            : faSharedShelf
                      }
                      size={20}
                    />
                  </span>
                  {shelf.archiveInfo.archiveName}
                </td>
                <td>
                  <span className="pl-3">
                    <Icon
                      icon={FlowDict[shelf?.archiveInfo.archiveType!]}
                      size={20}
                    />
                  </span>
                </td>
                <td>
                  <span className="pl-4">{shelf.mediaCount || 0}</span>
                </td>
                <td>
                  <div className="pl-3">
                    <Avatar
                      src={
                        getAvatarPath(slug, shelf.archiveInfo.createdBy!, {
                          domain: true,
                        }) || ""
                      }
                      size={24}
                    />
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

export default HomeArchive;

const SHELVE_TYPE = [
  {
    id: "Hub Shelf",
    value: "Hub",
  },
  {
    id: "All Shelves",
    value: "All",
  },
];
