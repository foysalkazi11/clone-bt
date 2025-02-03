import { ApolloCache, useMutation } from "@apollo/client";
import {
  CREATE_NEW_MEDIA_DATA,
  GET_SHELF_CONTENT,
} from "@graphql/shelf.graphql";
import {
  FileBundleSortEnum,
  MediaContentFragment,
  MediaTypeEnum,
  MediaWithVersionFragment,
  NewMediaDataInput,
  ShelfContentQuery,
} from "@type/graphql";

const useCreateNewMediaData = () => {
  const [updateShelf] = useMutation(CREATE_NEW_MEDIA_DATA);
  const updateShelfData = useUpdateShelfDate();
  const addToNewMediaData = async (input: NewMediaDataInput) => {
    await updateShelf({
      variables: {
        input,
      },
      update(cache, mediaData) {
        if (!mediaData) return;
        updateShelfData(
          input.archiveId,
          cache,
          mediaData.data?.createNewMediaData.mediaData || [],
          // mediaData?.data?.createNewMediaData?.mediaData || [],
        );
      },
    });
  };
  return addToNewMediaData;
};
export type TNewMediaData = MediaWithVersionFragment;
export const useUpdateShelfDate = () => {
  const updateShelfData = (
    archiveId: string,
    cache: ApolloCache<any>,
    newData: TNewMediaData[],
  ) => {
    console.log(archiveId, newData);
    cache.updateQuery(
      {
        query: GET_SHELF_CONTENT,
        variables: {
          archiveId: archiveId,
          limit: 10,
          mediaType: MediaTypeEnum.All,
          searchTerm: "",
          sortBy: FileBundleSortEnum.NewFirst,
          nextToken: null,
          userId: "",
          fileType: "",
          tags: null,
        },
      },
      (data) => {
        console.log(data)
        if (!data) return;
        console.log({
          getAllMediaDataByArchiveId: {
            ...data.getAllMediaDataByArchiveId,
            mediaData: [
              ...(newData || []),
              // ...data.getAllMediaDataByArchiveId.mediaData,
            ],
          },
        });
        return {
          getAllMediaDataByArchiveId: {
            ...data.getAllMediaDataByArchiveId,
            mediaData: [
              ...(newData || []),
              // ...data.getAllMediaDataByArchiveId.mediaData,
            ],
          },
        };
      },
    );
  };

  return updateShelfData;
};

export default useCreateNewMediaData;
