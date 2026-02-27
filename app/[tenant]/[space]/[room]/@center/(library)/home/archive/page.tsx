"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faEllipsisV, faFolders } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, use, useState } from "react";
import { EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import { useQuery } from "@apollo/client";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import useShelf from "@atomic/pages/archive/hooks/useShelf";
import ContentList from "@atomic/pages/archive/partials/contents/ContentList.component";
import { useParams, usePathname, useRouter } from "next/navigation";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faBars, faGrid2 } from "@fortawesome/pro-regular-svg-icons";
import {
  ArchiveTypeEnum,
  FileBundleSortEnum,
  GetArchivesQuery,
  MediaTypeEnum,
  SmartCollectionEnum,
} from "@type/graphql";
import { useShelfFilters } from "@atomic/pages/shelves/hooks/useShelfFilters";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import UserSelect from "@atomic/ui/users/Select";
import DateRangePicker from "@atomic/ui/forms/date-range";
import getContentTypes from "@atomic/pages/shelves/utils/getContentType";
import { getCollections } from "@atomic/pages/toolbox/posts/data/filter";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { useShelves } from "hooks/api/useShelf";
import { useMediaList } from "hooks/interface/useMediaList";
import { useMediaTags } from "hooks/interface/useMediaTags";

const ArchiveHub = (props: AppPageProps) => {
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) as Record<string, string | string[] | undefined>;
  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const archiveId = (searchParams["shelves"] ?? "") as string;
  const chatId = (searchParams["chatId"] ?? "") as string;

  const navigation = useNavigation();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<Params & { archiveId: string }>();
  const { id: userId } = useUser();

  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.NewFirst,
  );

  const { filters, dispatch } = useShelfFilters();
  const toggleShelf = useShelf({});
  const { scheduleMeetId } = useMeetupContext();

  const { data, loading, fetchMore } = useMediaList({ sortBy });
  const { tags } = useMediaTags();
  const shelves = useShelves();

  const observer = useIntersectionObserver(fetchMore);
  const { data: media } = useGetAMediaData(mediaId);

  if (mediaId)
    return (
      <EmbedViewer
        content={{
          ...media?.mediaInfo!,
          contentFrom: "archive",
          versionId: media?._id!,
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
        title="Shelves"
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
        className={`p-6 h-[calc(100vh-var(--header)*2)] overflow-auto scrollbar scrollbar-1`}
      >
        <div className="flex justify-between items-center">
          <span>{data?.total} Results</span>
          <div>
            <Icon icon={faBars} className="mr-2" />
            <Icon icon={faGrid2} color="primary" />
          </div>
          <SortBy sortBy={sortBy} onChange={setSortBy} />
        </div>
        <div className="flex flex-wrap gap-2 pt-4 pb-6">
          {filters.shelves && (
            <Select
              className="p-2 bg-gray-100"
              options={getShelves(shelves)}
              value={filters.shelves}
              onChange={(shelves) =>
                dispatch({ type: "SET_SHELVES", payload: shelves })
              }
            />
          )}
          {filters.user && (
            <UserSelect
              className="p-2 bg-gray-100"
              value={filters.user}
              onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
            />
          )}
          {filters.date.startDate && filters.date.endDate && (
            <DateRangePicker
              inputClassName="py-2 px-2"
              placeholder="Date"
              value={filters.date}
              onChange={(date) => dispatch({ type: "SET_DATE", payload: date })}
            />
          )}
          {filters.type && (
            <Select
              className="p-2 bg-gray-100"
              options={getContentTypes()}
              value={filters.type}
              onChange={(type) =>
                dispatch({ type: "SET_TYPE", payload: type as MediaTypeEnum })
              }
            />
          )}
          {filters.collection && (
            <Select
              className="p-2 bg-gray-100 "
              options={getCollections()}
              value={filters.collection}
              onChange={(colletion) =>
                dispatch({
                  type: "SET_COLLECTION",
                  payload: colletion as SmartCollectionEnum,
                })
              }
            />
          )}

          {filters.tags && filters.tags.length > 0 && (
            <Select
              multiple
              maxDisplayItems={1}
              placeholder="Tags"
              options={
                tags?.map((tag) => ({
                  value: tag,
                  label: `#${tag}`,
                })) || []
              }
              values={filters.tags}
              onChangeMultiple={(tags) =>
                dispatch({ type: "SET_TAGS", payload: tags })
              }
              className="p-2 bg-gray-100 text-gray-400 "
            />
          )}
        </div>
        <ContentList
          className="grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3"
          inheritArchiveId={archiveId}
          loading={loading}
          contents={data?.mediaData! || []}
          observer={observer}
          contentFrom={"archive"}
          onAvatarClick={(value) =>
            dispatch({ type: "SET_USER", payload: value })
          }
          onFileIconClick={(value, mediaType) => {
            if (mediaType !== "FILE") {
              dispatch({ type: "SET_TYPE", payload: mediaType });
            } else {
              dispatch({ type: "SET_FILETYPE", payload: value });
            }
          }}
          toggleShelf={toggleShelf}
        />
      </section>
    </Fragment>
  );
};

export default ArchiveHub;

function getShelves(data?: GetArchivesQuery["getAllSpaceArchives"]) {
  return data?.map((shelf) => ({
    value: shelf._id,
    label: (
      <button className="flex items-center gap-1">
        <i className="w-4 h-4 mr-2 flex items-center justify-center">
          <Icon
            color="primary"
            icon={
              shelf.archiveInfo.archiveType === ArchiveTypeEnum.NoFlow
                ? faFolders
                : shelf.isSourceVersion
                  ? faSourceShelf
                  : faSharedShelf
            }
            size={20}
          />
        </i>
        <span className="text-left line-clamp-1 text-fg-dark">
          {shelf.archiveInfo.archiveName}
        </span>
      </button>
    ),
  }));
}
