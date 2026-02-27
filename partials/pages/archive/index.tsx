"use client";
import { useMutation, useQuery } from "@apollo/client";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import Options from "@atomic/molecules/options/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faChevronDown,
  faEllipsisV,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SHELF,
  GET_ARCHIVE,
  GET_SHELF_CONTENT,
} from "@graphql/shelf.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment, use, useState } from "react";
import useNavigation from "hooks/useNavigation";
import ShelfForm from "./partials/editForm/ShelfForm";
import routes from "routes";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import styles from "./index.module.scss";
import useDebounce from "hooks/useDebounce";
import useFilterContent from "hooks/api/useFilterContent";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import FilterByTags from "./partials/filterByTags/FilterByTags.component";
import { ArchiveTypeEnum, SpaceAccessEnum } from "@type/graphql";
import useShelf from "./hooks/useShelf";
import ContentList from "./partials/contents/ContentList.component";
import { faLock } from "@fortawesome/pro-solid-svg-icons";
import { theme } from "configs/themes";
import { FlowDict } from "data/shelf";
import { faEye, faFilter } from "@fortawesome/pro-light-svg-icons";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faFolders } from "@fortawesome/pro-solid-svg-icons";
import TippyTooltip from "library/tippy";
import getEntitySource from "utils/server/getSource";

const ArchiveList = (
  props: AppPageProps & {
    contentFrom?: "archive" | "pageContent";
    backIconProps?: IconButtonProps;
    contentListContainerClassName?: string;
  },
) => {
  const {
    contentFrom,
    contentListContainerClassName = "grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3",
  } = props;
  const params = props.params != null ? use(props.params) : ({} as Params);
  const { archiveId, space } = params;
  const router = useRouter();
  const { toSpace } = useNavigation();

  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const query = useDebounce(searchTerm, 500);

  const { data: shelfdata } = useQuery(GET_ARCHIVE, {
    variables: { archiveId },
  });

  const variables = React.useMemo(
    () => ({
      limit: 10,
      archiveId,
      mediaType: mediaFilterCriteria.mediaType,
      searchTerm: query,
      sortBy: mediaFilterCriteria.sortBy,
      nextToken: null,
      userId: mediaFilterCriteria.userId,
      fileType: mediaFilterCriteria.fileType,
      tags: mediaFilterCriteria.tags.length ? mediaFilterCriteria.tags : null,
    }),
    [mediaFilterCriteria, query, archiveId],
  );

  const { data, loading, fetchMore } = useQuery(GET_SHELF_CONTENT, {
    variables,
    //fetchPolicy: "cache-and-network", // NOTE: This is a change from the original code, Wahid please take care of this cache policy. With cache, data is not being fetched properly.
  });
  const shelf = shelfdata?.getASpaceArchiveById.archiveInfo || null;
  const toggleShelf = useShelf({});

  const [deleteShelf] = useMutation(DELETE_SHELF, {
    update: (cache) => {
      cache.evict({ id: `ShelfVersion:${archiveId}` });
    },
    onCompleted: () => {
      router.push(
        toSpace({
          page: routes.library.participants,
        }),
      );
    },
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.getAllMediaDataByArchiveId.nextToken !== "";
    if (data.getAllMediaDataByArchiveId && hasMoreData) {
      fetchMore({
        variables: {
          nextToken: data.getAllMediaDataByArchiveId.nextToken,
        },
      });
    }
  };

  const observer = useIntersectionObserver(onFetchMore);
  const flowIcon = shelf?.archiveType && FlowDict[shelf?.archiveType];
  return (
    <Fragment>
      <Actionbar
        onCustomBack={
          isEdit
            ? () => setIsEdit(false)
            : () =>
                router.push(
                  toSpace({
                    page: routes.library.participants,
                    keepContext: true,
                    keepConversationContext: true,
                  }),
                )
        }
        hasSearch={!isEdit}
        title={isEdit ? "Edit Shelf" : shelf?.archiveName}
        titlePrefix={
          <Icon
            className="mr-2"
            icon={
              shelf?.archiveType === ArchiveTypeEnum.NoFlow
                ? faFolders
                : shelfdata?.getASpaceArchiveById.isSourceVersion
                  ? faSourceShelf
                  : faSharedShelf
            }
            color="primary"
            size={28}
          />
        }
        titleSuffix={
          <Fragment>
            {shelfdata?.getASpaceArchiveById.settings.archiveAccess ===
            SpaceAccessEnum.Private ? (
              <Icon
                icon={faLock}
                size={12}
                className="ml-2"
                color={
                  theme.status[
                    shelfdata?.getASpaceArchiveById.accessStatus || "default"
                  ]
                }
              />
            ) : null}
            <span className="ml-4  lg:ml-7">
              <TippyTooltip content={getEntitySource(shelf!)}>
                <i className="pointer">
                  {flowIcon && <Icon icon={flowIcon} size={18} />}
                </i>
              </TippyTooltip>

              {shelf?.viewOnly && (
                <Icon icon={faEye} size={18} className="ml-2" />
              )}
            </span>
          </Fragment>
        }
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
        backIconProps={props?.backIconProps || {}}
      >
        {!isEdit && (
          <Fragment>
            <IconButton
              className="mr-2"
              variant="outline"
              icon={faPlus}
              onClick={() => router.push(`${archiveId}/upload`)}
            />

            <Options
              variant="outline"
              icon={faEllipsisV}
              size={32}
              onEdit={() => setIsEdit(!isEdit)}
              onDelete={async () => {
                await deleteShelf({
                  variables: {
                    input: {
                      archiveId,
                    },
                  },
                });
                router.push(
                  toSpace({
                    keepContext: true,
                    page: routes.library.shelves,
                  }),
                );
              }}
            />
          </Fragment>
        )}
      </Actionbar>
      <div
        style={{ display: isEdit ? "none" : "block" }}
        className={`pl-5 pr-5 pt-5 pb-5 ${styles.container}`}
      >
        <header className={styles.actions}>
          <span>
            {data?.getAllMediaDataByArchiveId?.mediaData?.length} Results
          </span>
          <Menu placement="bottom-end" items={menuItems}>
            <button className={styles.actions__filter}>
              <div>
                <Icon
                  icon={
                    menuItems.find(
                      (menu) => menu.value === mediaFilterCriteria.mediaType,
                    )?.icon || faFilter
                  }
                  size={15}
                  className="mr-2"
                  color="primary"
                />
                {capitalizeFirstLetter(
                  mediaFilterCriteria.mediaSelectedType.toLowerCase(),
                ) ||
                  capitalizeFirstLetter(
                    mediaFilterCriteria.mediaType.toLowerCase(),
                  )}
              </div>
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <div className="flex items-center gap-2">
            <FilterByTags
              archiveId={archiveId}
              onSelectTag={(value) => updateFilterCriteria("tags", value)}
              isActiveTag={(value) => mediaFilterCriteria.tags.includes(value)}
              activeTagLength={mediaFilterCriteria.tags.length}
            />
            <SortBy
              sortBy={mediaFilterCriteria.sortBy}
              onChange={(sortBy) => updateFilterCriteria("sortBy", sortBy)}
            />
          </div>
        </header>

        <ContentList
          className={contentListContainerClassName}
          loading={loading}
          contents={data?.getAllMediaDataByArchiveId.mediaData || []}
          observer={observer}
          contentFrom={props.contentFrom || "archive"}
          onAvatarClick={(value) => updateFilterCriteria("userId", value)}
          onFileIconClick={(value, mediaType) => {
            if (mediaType !== "FILE") {
              updateFilterCriteria("mediaType", mediaType);
            } else {
              updateFilterCriteria("fileType", value);
            }
          }}
          toggleShelf={toggleShelf}
        />
      </div>
      {isEdit && (
        <div className="ml-10 mr-10">
          <ShelfForm
            isEdit
            spaceId={space}
            data={shelfdata?.getASpaceArchiveById.archiveInfo!}
            shelf={{
              id: archiveId,
              name: shelf?.archiveName ?? "",
              description: shelf?.description ?? "",
              isPrivate: false,
              users: [],
              groupIds: shelfdata?.getASpaceArchiveById.groupIds || [],
              access:
                shelfdata?.getASpaceArchiveById.settings.archiveAccess ||
                SpaceAccessEnum.Public,
            }}
            isSource={shelfdata?.getASpaceArchiveById.isSourceVersion || true}
            onSuccess={() => setIsEdit(false)}
          />
        </div>
      )}
    </Fragment>
  );
};

export default ArchiveList;
