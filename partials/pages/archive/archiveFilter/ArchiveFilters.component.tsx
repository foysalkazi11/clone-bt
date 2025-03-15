"use client";

import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faFolders, faPlus } from "@fortawesome/pro-solid-svg-icons";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import React, { Fragment } from "react";
import styles from "./ArchiveFilters.module.scss";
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
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useSpace } from "context/Space.context";
import AddToArchive from "app/[tenant]/[space]/[room]/@sidemenu/partials/utils/Archive";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePanel } from "context/Panel.context";
import { useUser } from "context/Auth.context";

const ArchiveFilters = () => {
  const { slug } = useTenant();
  const { id: spaceId } = useSpace();
  const { id: userId } = useUser();

  const { closePanel } = usePanel();
  const isMobile = useMediaQuery("md");

  const router = useRouter();
  const navigate = useNavigation();
  const params = useParams<Params & { archiveId: string }>();
  const searchParams = useSearchParams();
  const activeArchiveId = params.archiveId || searchParams.get("archiveId");

  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        spaceId,
        personalMessageId: params.chat ? userId : "",
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Shelves">
        <AddToArchive />
      </Actionbar>
      <section className="px-4 py-8 lg:px-10 lg:py-10 ">
        <div className="px-4 pt-2 pb-4 relative border border-gray-200 rounded-lg">
          <table className={styles.table}>
            <thead>
              <th>
                <span>Shelf Name</span>
              </th>
              <th>
                <span>Flow</span>
              </th>
              <th>
                <span>Content</span>
              </th>
              <th>
                <span>Owner</span>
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
                    if (isMobile) {
                      closePanel("right");
                    }
                    let selectPath = "";
                    let unselectPath = "";
                    // For handle direct message
                    if (params.chat) {
                      selectPath = navigate.toSpace({
                        page: routes.library.messages,
                        extension: [
                          params.chat,
                          "conversation",
                          routes.library.shelves,
                          shelf._id,
                        ],
                        keepContext: true,
                      });
                      unselectPath = navigate.toSpace({
                        page: routes.library.messages,
                        extension: [
                          params.chat,
                          "conversation",
                          routes.library.shelves,
                        ],
                        keepContext: true,
                      });
                    } else {
                      selectPath = navigate.toSpace({
                        page: routes.library.shelves,
                        extension: [shelf._id],
                        keepContext: true,
                      });
                      unselectPath = navigate.toSpace({
                        page: routes.library.shelves,
                        extension: [""],
                        keepContext: true,
                      });
                    }

                    if (activeArchiveId) {
                      router.push(unselectPath);
                    } else {
                      router.push(selectPath);
                    }
                  }}
                >
                  <td>
                    <span className={styles["folder-icon"]}>
                      <Icon
                        className={styles.link__icon}
                        icon={
                          shelf.archiveInfo.archiveType ===
                          ArchiveTypeEnum.NoFlow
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
                    <span className={styles["flow-icon"]}>
                      <Icon
                        icon={FlowDict[shelf?.archiveInfo.archiveType!]}
                        size={20}
                      />
                    </span>
                  </td>
                  <td className={styles["contents-cell"]}>
                    <span>{shelf.mediaCount || 0}</span>
                  </td>
                  <td>
                    <div className={styles.avatar}>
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
        </div>
      </section>
    </Fragment>
  );
};

export default ArchiveFilters;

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
