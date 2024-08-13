import { useMutation } from "@apollo/client";
import {
  CREATE_NEW_MEDIA_DATA,
  GET_SHELF_CONTENT,
} from "@graphql/shelf.graphql";
import {
  FileBundleSortEnum,
  MediaTypeEnum,
  NewMediaDataInput,
} from "@type/graphql";

const useCreateNewMediaData = () => {
  const [updateShelf] = useMutation(CREATE_NEW_MEDIA_DATA);
  const addToNewMediaData = async (input: NewMediaDataInput) => {
    await updateShelf({
      variables: {
        input,
      },
      update(cache, mediaData) {
        if (!mediaData) return;
        cache.updateQuery(
          {
            query: GET_SHELF_CONTENT,
            variables: {
              archiveId: input.archiveId,
              limit: 5,
              mediaType: MediaTypeEnum.All,
              searchTerm: "",
              sortBy: FileBundleSortEnum.Ascending,
              nextToken: null,
              userId: "",
              fileType: "",
            },
          },
          (data) => {
            if (!data) return;
            return {
              getAllMediaDataByArchiveId: {
                ...data.getAllMediaDataByArchiveId,
                mediaData: [
                  ...(mediaData?.data?.createNewMediaData?.mediaData || []),
                  // ...data.getAllMediaDataByArchiveId.mediaData,
                ],
              },
            };
          },
        );
      },
    });
  };
  return addToNewMediaData;
};

export default useCreateNewMediaData;
