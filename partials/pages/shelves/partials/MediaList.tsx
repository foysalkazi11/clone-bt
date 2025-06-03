"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEllipsisV,
  faFolders,
  faBars,
  faGrid2,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, useState } from "react";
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
import dynamic from "next/dynamic";
import Unselect from "@atomic/ui/forms/select/Unselect";
import { useShelves } from "hooks/api/useShelf";
import { useMediaList } from "hooks/interface/useMediaList";
import { useMediaTags } from "hooks/interface/useMediaTags";

const MediaUpload = dynamic(
  () => import("@atomic/pages/shelves/partials/MediaUpload"),
  {
    ssr: false,
  },
);

interface MediaListProps extends PageProps {
  onShowComments?: (shelfId: string, mediaId: string) => void;
}
const MediaList = (props: MediaListProps) => {
  const { searchParams, onShowComments } = props;
  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const archiveId = searchParams["shelves"] || "";
  const chatId = searchParams["chatId"] || "";

  const navigation = useNavigation();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<Params & { archiveId: string }>();
  const { id: userId } = useUser();

  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  const [showUpload, setShowUpload] = useState(false);

  const { filters, dispatch } = useShelfFilters();
  const toggleShelf = useShelf({});
  const { scheduleMeetId } = useMeetupContext();

  const { data, loading, fetchMore } = useMediaList({ sortBy });
  const { tags } = useMediaTags();

  const shelves = useShelves();

  const observer = useIntersectionObserver(fetchMore);
  const { data: media } = useGetAMediaData(mediaId);

  if (showUpload && filters.shelves) {
    return (
      <MediaUpload
        shelfId={filters.shelves}
        onClose={() => setShowUpload(false)}
      />
    );
  }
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
        {filters.shelves && (
          <IconButton
            icon={faPlus}
            variant="outline"
            className="mr-2"
            onClick={() => setShowUpload(true)}
          />
        )}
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
            <Unselect
              onClose={() => dispatch({ type: "SET_SHELVES", payload: "" })}
            >
              <Select
                className="p-2 bg-gray-100"
                options={getShelves(shelves)}
                value={filters.shelves}
                onChange={(shelves) =>
                  dispatch({ type: "SET_SHELVES", payload: shelves })
                }
              />
            </Unselect>
          )}
          {filters.user && (
            <Unselect
              onClose={() => dispatch({ type: "SET_USER", payload: "" })}
            >
              <UserSelect
                className="p-2 bg-gray-100"
                value={filters.user}
                onChange={(user) =>
                  dispatch({ type: "SET_USER", payload: user })
                }
              />
            </Unselect>
          )}
          {filters.date.startDate && filters.date.endDate && (
            <Unselect
              onClose={() =>
                dispatch({
                  type: "SET_DATE",
                  payload: {
                    startDate: null,
                    endDate: null,
                  },
                })
              }
            >
              <DateRangePicker
                inputClassName="py-2 px-2"
                placeholder="Date"
                value={filters.date}
                onChange={(date) =>
                  dispatch({ type: "SET_DATE", payload: date })
                }
              />
            </Unselect>
          )}
          {filters.type && (
            <Unselect
              onClose={() =>
                dispatch({ type: "SET_TYPE", payload: MediaTypeEnum.All })
              }
            >
              <Select
                className="p-2 bg-gray-100"
                options={getContentTypes()}
                value={filters.type}
                onChange={(type) =>
                  dispatch({ type: "SET_TYPE", payload: type as MediaTypeEnum })
                }
              />
            </Unselect>
          )}
          {filters.collection && (
            <Unselect
              onClose={() =>
                dispatch({
                  type: "SET_COLLECTION",
                  payload: SmartCollectionEnum.Recommended,
                })
              }
            >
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
            </Unselect>
          )}

          {filters.tags && filters.tags.length > 0 && (
            <Unselect
              onClose={() => dispatch({ type: "SET_TAGS", payload: [] })}
            >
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
            </Unselect>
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
          onToggleCommentPanel={onShowComments}
        />
      </section>
    </Fragment>
  );
};

export default MediaList;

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
