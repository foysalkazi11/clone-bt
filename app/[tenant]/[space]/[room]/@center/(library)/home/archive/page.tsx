"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import FilterByTags from "@atomic/pages/archive/partials/filterByTags/FilterByTags.component";
import {
  faChevronDown,
  faClose,
  faEllipsisV,
  faFolders,
  faSearch,
} from "@fortawesome/pro-light-svg-icons";
import data from "intl-tel-input/data";
import React, { Fragment, useState } from "react";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import useDebounce from "hooks/useDebounce";

import styles from "./page.module.scss";
import useFilterContent from "hooks/api/useFilterContent";
import {
  GET_SHELF_CONTENT,
  GET_SHELF_HUB_CONTENT,
} from "@graphql/shelf.graphql";
import { useQuery } from "@apollo/client";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import useShelf from "@atomic/pages/archive/hooks/useShelf";
import ContentList from "@atomic/pages/archive/partials/contents/ContentList.component";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const ArchiveHub = (props: PageProps) => {
  const { searchParams } = props;
  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const archiveId = searchParams["archiveId"] || "";
  const navigation = useNavigation();
  const router = useRouter();
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const { menuItems, mediaFilterCriteria, updateFilterCriteria } =
    useFilterContent();
  const toggleShelf = useShelf({});

  const query = useDebounce(searchTerm, 500);
  const { data, loading, fetchMore } = useQuery(GET_SHELF_HUB_CONTENT, {
    variables: {
      limit: 20,
      mediaType: mediaFilterCriteria.mediaType,
      searchTerm: query,
      sortBy: mediaFilterCriteria.sortBy,
      nextToken: null,
      userId: mediaFilterCriteria.userId,
      fileType: mediaFilterCriteria.fileType,
      tags: mediaFilterCriteria.tags.length ? mediaFilterCriteria.tags : null,
      archiveIds: archiveId ? [archiveId] : [],
    },
    // fetchPolicy: "no-cache",  // NOTE: This is a change from the original code, Wahid please take care of this cache policy. With cache, data is not being fetched properly.
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.getAllMediaDataByArchiveIdsForHub.nextToken !== "";
    if (data.getAllMediaDataByArchiveIdsForHub && hasMoreData) {
      fetchMore({
        variables: {
          nextToken: data.getAllMediaDataByArchiveIdsForHub.nextToken,
        },
      });
    }
  };

  const observer = useIntersectionObserver(onFetchMore);
  const { data: media } = useGetAMediaData(mediaId);

  if (mediaId)
    return (
      <EmbedViewer
        content={{
          ...media?.getAMediaVersionData.mediaInfo!,
          contentFrom: "archive",
          versionId: media?.getAMediaVersionData._id!,
          // mediaId: mediaId // Commented out to avoid error
        }}
        contentFrom="archive"
        // mediaId={mediaId} // Commented out to avoid error
        show={false}
        onShow={() => {}}
        onHide={() => router.replace(pathname)}
      />
    );

  return (
    <Fragment>
      <Actionbar
        // backIcon={faClose}
        onCustomBack={() =>
          router.push(
            navigation.toSpace({
              page: routes.library.stream,
              keepContext: true,
            }),
          )
        }
        backIconProps={{
          icon: faClose,
          variant: "outline",
          iconColor: undefined,
        }}
        title="All Shelf Content"
        hasSearch
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
        titlePrefix={
          <Icon icon={faFolders} color="primary" className="mr-2" size={32} />
        }
      >
        <IconButton icon={faEllipsisV} variant="outline" />
      </Actionbar>
      <section className={`pl-5 pr-5 pt-5 pb-5 ${styles.container}`}>
        <header className={styles.actions}>
          <span>
            {data?.getAllMediaDataByArchiveIdsForHub?.mediaData?.length} Results
          </span>
          <Menu placement="bottom-end" items={menuItems}>
            <button className={styles.actions__filter}>
              {capitalizeFirstLetter(
                mediaFilterCriteria.mediaSelectedType.toLowerCase(),
              ) ||
                capitalizeFirstLetter(
                  mediaFilterCriteria.mediaType.toLowerCase(),
                )}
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
          className="grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3"
          inheritArchiveId={archiveId}
          loading={loading}
          contents={data?.getAllMediaDataByArchiveIdsForHub.mediaData! || []}
          observer={observer}
          contentFrom={"archive"}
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
      </section>
    </Fragment>
  );
};

export default ArchiveHub;
