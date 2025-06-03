import { useQuery } from "@apollo/client";
import { useShelfFilters } from "@atomic/pages/shelves/hooks/useShelfFilters";
import {
  GET_SHELF_HUB_CONTENT,
  GET_SHELF_HUB_CONTENT_GLOBAL,
} from "@graphql/shelf.graphql";
import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import {
  HubShelfContentQuery,
  HubShelfContentGlobalQuery,
} from "@type/graphql";

interface MediaListFilters {
  type?: MediaTypeEnum;
  search?: string;
  user?: string;
  fileType?: string;
  tags?: string[];
  shelves?: string;
}

interface UseMediaListProps {
  sortBy: FileBundleSortEnum;
  limit?: number;
}

type MediaVersionTypesWithNextToken = NonNullable<
  HubShelfContentQuery["getAllMediaDataByArchiveIdsForHub"]
>;

interface UseMediaListReturn {
  data: MediaVersionTypesWithNextToken | null;
  loading: boolean;
  fetchMore: () => void;
  hasMore: boolean;
}

const DEFAULT_LIMIT = 20;

export const useMediaList = ({
  sortBy,
  limit = DEFAULT_LIMIT,
}: UseMediaListProps): UseMediaListReturn => {
  const { filters } = useShelfFilters();
  const { slug: tenantId } = useTenant();
  const { id } = useUser();

  const queryVariables = {
    limit,
    mediaType: filters.type,
    searchTerm: filters.search,
    sortBy,
    nextToken: null,
    userId: filters.user,
    fileType: filters.fileType,
    tags: filters.tags,
    archiveIds: filters.shelves ? [filters.shelves] : [],
    ...(id ? {} : { tenantId }),
  };

  const {
    data: hubData,
    loading: hubLoading,
    fetchMore: hubFetchMore,
  } = useQuery<HubShelfContentQuery>(GET_SHELF_HUB_CONTENT, {
    variables: queryVariables,
    skip: !id,
  });

  const {
    data: globalData,
    loading: globalLoading,
    fetchMore: globalFetchMore,
  } = useQuery<HubShelfContentGlobalQuery>(GET_SHELF_HUB_CONTENT_GLOBAL, {
    variables: queryVariables,
    skip: !!id,
  });

  const mediaData = id
    ? hubData?.getAllMediaDataByArchiveIdsForHub
    : globalData?.getAllMediaDataByArchiveIdsForHubGlobal;

  const hasMore = mediaData?.nextToken !== "";

  const handleFetchMore = () => {
    if ((id ? hubLoading : globalLoading) || !mediaData || !hasMore) return;

    const fetchMoreFn = id ? hubFetchMore : globalFetchMore;
    fetchMoreFn({
      variables: {
        ...queryVariables,
        nextToken: mediaData.nextToken,
      },
    });
  };

  return {
    data: mediaData || null,
    loading: id ? hubLoading : globalLoading,
    fetchMore: handleFetchMore,
    hasMore,
  };
};
