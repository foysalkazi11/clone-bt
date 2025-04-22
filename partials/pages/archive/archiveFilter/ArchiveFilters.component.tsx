"use client";

import { useMutation, useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faFolders, faLock, faPlus } from "@fortawesome/pro-solid-svg-icons";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import React, { Fragment, useState } from "react";
import styles from "./ArchiveFilters.module.scss";
import {
  AccessStatus,
  ArchiveTypeEnum,
  GetArchivesQuery,
  InviteType,
  SpaceAccessEnum,
} from "@type/graphql";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { FlowDict } from "data/shelf";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useSpace } from "context/Space.context";
import AddToArchive from "app/[tenant]/[space]/[room]/@sidemenu/partials/utils/Archive";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePanel } from "context/Panel.context";
import { useUser } from "context/Auth.context";
import { theme } from "configs/themes";
import { SEND_JOIN_REQUEST } from "@graphql/component/Authorization.graphql";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import TippyTooltip from "library/tippy";
import getEntitySource from "utils/server/getSource";
import { useMeetupContext } from "context/Meetup.context";

type TShelf = GetArchivesQuery["getAllSpaceArchives"][number];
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
  const isRoom = params?.room !== "room";
  const { scheduleMeetId } = useMeetupContext();
  const chatId = searchParams?.get("chatId");

  const [requestingShelf, setRequestingShelf] = useState<TShelf | null>(null);
  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        spaceId,
        personalMessageId: params.chat || chatId ? userId : "",
        roomSlug: isRoom ? params?.room : "",
        meetId: scheduleMeetId,
      },
    },
  });
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);
  const onJoinPrivateSpace = (notes: string) => {
    onRequestPrivate({
      variables: {
        input: {
          inviteType: InviteType.Shelf,
          spaceId,
          shelfVersionId: requestingShelf?._id,
          note: notes,
        },
      },
      update: (cache) => {
        cache.modify({
          id: `ShelfVersion:${requestingShelf?._id}`,
          fields: {
            accessStatus: () => AccessStatus.Pending,
          },
        });
      },
    });
  };
  return (
    <Fragment>
      <RequestAccess
        name={requestingShelf?.archiveInfo.archiveName}
        type="Shelf"
        show={requestingShelf !== null}
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingShelf(null)}
      />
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
              {data?.getAllSpaceArchives.map((shelf) => {
                const isPrivate =
                  shelf.settings.archiveAccess === SpaceAccessEnum.Private;
                const accessStatus = shelf.accessStatus;
                return (
                  <tr
                    key={shelf._id}
                    className={
                      shelf._id === activeArchiveId ? styles.row_active : ""
                    }
                    onClick={() => {
                      if (isPrivate && accessStatus === null) {
                        return setRequestingShelf(shelf);
                      }
                      if (isMobile) {
                        closePanel("right");
                      }

                      // If the selected shelf is already active, unselect it and navigate to the main shelves page
                      if (activeArchiveId === shelf._id) {
                        router.push(
                          navigate.toSpace({
                            page: routes.library.shelves,
                            extension: [""],
                            keepContext: true,
                            keepConversationContext: true,
                          }),
                        );
                      } else {
                        router.push(
                          navigate.toSpace({
                            page: routes.library.shelves,
                            extension: [shelf._id],
                            keepContext: true,
                            keepConversationContext: true,
                          }),
                        );
                      }
                    }}
                  >
                    <td>
                      <h4 className="flex items-center gap-2 text-sm">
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
                        <i>
                          {isPrivate && (
                            <Icon
                              icon={faLock}
                              size={12}
                              color={theme.status[accessStatus || "default"]}
                              className="translate-y-[-1px]"
                            />
                          )}
                        </i>
                      </h4>
                    </td>
                    <td>
                      <TippyTooltip
                        content={getEntitySource(shelf.archiveInfo)}
                      >
                        <span className={styles["flow-icon"]}>
                          <Icon
                            icon={FlowDict[shelf?.archiveInfo.archiveType!]}
                            size={20}
                          />
                        </span>
                      </TippyTooltip>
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
                );
              })}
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
