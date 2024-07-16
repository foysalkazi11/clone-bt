"use client";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ContentList from "@atomic/templates/contents/ContentList.component";
import {
  faChevronDown,
  faEllipsisV,
  faFile,
  faImage,
  faLink,
  faMessagePen,
  faPlus,
  faSquareList,
} from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SHELF,
  GET_ARCHIVE,
  GET_SHELF_CONTENT,
} from "@graphql/shelf.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useRouter } from "next/navigation";
import React, { Fragment, useEffect, useState } from "react";
import useNavigation from "hooks/useNavigation";
import ShelfForm from "@atomic/organism/Shelf/ShelfForm.organism";
import routes from "routes";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import { MediaTypeEnum, FileBundleSortEnum } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";

import styles from "./page.module.scss";
import useDebounce from "hooks/useDebounce";
import useFilterContent from "hooks/api/useFilterContent";

const ArchiveListPage = (props: { params: Params & { archiveId: string } }) => {
  const { archiveId, space } = props.params;
  const router = useRouter();
  const { toSpace } = useNavigation();

  const [isEdit, setIsEdit] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const { mediaFilterCriteria, updateFilterCriteria } = useFilterContent();
  const query = useDebounce(searchTerm, 500);

  const { data: shelfdata } = useQuery(GET_ARCHIVE, {
    variables: { archiveId },
  });
  const { data, loading, fetchMore } = useQuery(GET_SHELF_CONTENT, {
    variables: {
      limit: 10,
      archiveId,
      mediaType: mediaFilterCriteria.mediaType,
      searchTerm: query,
      sortBy: mediaFilterCriteria.sortBy,
      nextToken: null,
      userId: mediaFilterCriteria.userId,
      fileType: mediaFilterCriteria.fileType,
    },
  });

  const shelf = shelfdata?.getASpaceArchiveById || null;

  const [deleteShelf] = useMutation(DELETE_SHELF, {
    update: (cache) => {
      cache.evict({ id: `${shelf?.__typename}:${archiveId}` });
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

  return (
    <Fragment>
      <Actionbar
        hasSearch
        title={shelf?.archiveName}
        onCustomBack={isEdit ? () => setIsEdit(false) : null}
      >
        <IconButton
          className="mr-10"
          variant="outline"
          icon={faPlus}
          onClick={() => router.push(`${archiveId}/upload`)}
        />
        <Options
          variant="outline"
          className="mr-10"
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
                page: routes.library.meetups,
              }),
            );
          }}
        />
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
      </Actionbar>
      <div
        style={{ display: isEdit ? "none" : "block" }}
        className="ml-20 mr-20 mt-20 mb-20"
      >
        <header className={styles.actions}>
          <span>
            {data?.getAllMediaDataByArchiveId.mediaData.length} Results
          </span>
          <Menu
            placement="bottom-end"
            items={[
              {
                title: "All",
                icon: faSquareList,
                handler: () =>
                  updateFilterCriteria("mediaType", MediaTypeEnum.All),
                isSelected: mediaFilterCriteria.mediaType === MediaTypeEnum.All,
              },
              {
                title: "Image",
                icon: faImage,
                handler: () =>
                  updateFilterCriteria("mediaType", MediaTypeEnum.Image),
                isSelected:
                  mediaFilterCriteria.mediaType === MediaTypeEnum.Image,
              },
              {
                title: "File",
                icon: faFile,
                handler: () =>
                  updateFilterCriteria("mediaType", MediaTypeEnum.File),
                isSelected:
                  mediaFilterCriteria.mediaType === MediaTypeEnum.File,
              },
              {
                title: "Links",
                icon: faLink,
                handler: () =>
                  updateFilterCriteria("mediaType", MediaTypeEnum.Link),
                isSelected:
                  mediaFilterCriteria.mediaType === MediaTypeEnum.Link,
              },
              {
                title: "Blogs",
                icon: faMessagePen,
                handler: () =>
                  updateFilterCriteria("mediaType", MediaTypeEnum.Blog),
                isSelected:
                  mediaFilterCriteria.mediaType === MediaTypeEnum.Blog,
              },
            ]}
          >
            <button className={styles.actions__filter}>
              {mediaFilterCriteria.mediaType}
              <Icon icon={faChevronDown} size={15} />
            </button>
          </Menu>
          <SortBy
            onChange={(sortBy) => updateFilterCriteria("sortBy", sortBy)}
            sortBy={mediaFilterCriteria.sortBy}
          />
        </header>

        <ContentList
          loading={loading}
          contents={data?.getAllMediaDataByArchiveId.mediaData ?? []}
          observer={observer}
          contentFrom="archive"
          onAvatarClick={(value) => updateFilterCriteria("userId", value)}
          onFileIconClick={(value) => updateFilterCriteria("fileType", value)}
        />
      </div>
      {isEdit && (
        <div className="ml-40 mr-40">
          <ShelfForm
            isEdit
            spaceId={space}
            shelf={{
              id: archiveId,
              name: shelf?.archiveName ?? "",
              description: shelf?.description ?? "",
              isPrivate: false,
            }}
            onSuccess={() => setIsEdit(false)}
          />
        </div>
      )}
    </Fragment>
  );
};

export default ArchiveListPage;
