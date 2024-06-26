import { useMutation } from "@apollo/client";
import { UPDATE_SHELF } from "@graphql/archive.graphql";

const useShelf = (spaceId: string) => {
  const [updateShelf] = useMutation(UPDATE_SHELF);
  const addToShelf = async ({
    files = [],
    blogs = [],
    archiveId = "",
  }: {
    files?: string[];
    blogs?: string[];
    archiveId: string;
  }) => {
    await updateShelf({
      variables: {
        input: {
          archiveId,
          spaceId,
          files,
          spaceBlogIds: blogs,
        },
      },
    });
  };
  return addToShelf;
};

export default useShelf;
