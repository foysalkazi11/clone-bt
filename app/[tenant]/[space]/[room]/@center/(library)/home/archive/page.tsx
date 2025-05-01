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
import { faGrid, faList } from "@fortawesome/pro-regular-svg-icons";
import { FileBundleSortEnum } from "@type/graphql";
import { useShelfFilters } from "@atomic/pages/shelves/hooks/useShelfFilters";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import UserSelect from "@atomic/ui/users/Select";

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
  const { filters, dispatch } = useShelfFilters();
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
        title="Shelves"
        hasSearch
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
        titlePrefix={
          <Icon icon={faFolders} color="primary" className="mr-2" size={32} />
        }
        onCustomBack={() =>
          router.push(
            navigation.toSpace({
              page: routes.library.stream,
              keepContext: true,
            }),
          )
        }
      >
        <IconButton icon={faEllipsisV} variant="outline" />
      </Actionbar>
      <section
        className={`p-5 h-[calc(100vh-var(--header)*2)] overflow-auto scrollbar scrollbar-1`}
      >
        <div className="flex justify-between items-center">
          <span>{data?.getAllMediaDataByArchiveIdsForHub.total} Results</span>
          <div>
            <Icon icon={faList} className="mr-2" />
            <Icon icon={faGrid} color="primary" />
          </div>
          <SortBy sortBy={FileBundleSortEnum.Ascending} onChange={() => {}} />
        </div>
        <div className="flex flex-wrap gap-2 my-6">
          {filters.user && (
            <UserSelect
              className="p-2 bg-gray-100"
              value={filters.user}
              onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
            />
          )}
        </div>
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
