import { useMutation } from "@apollo/client";
import { UPDATE_SHELF } from "@graphql/archive.graphql";

const useShelf = (space: string, archive: string) => {
  const [updateShelf] = useMutation(UPDATE_SHELF);
  const addToShelf = async ({
    files = [],
    blogs = [],
  }: {
    files?: string[];
    blogs?: string[];
  }) => {
    await updateShelf({
      variables: {
        input: {
          archiveId: archive,
          spaceId: space,
          files,
          spaceBlogIds: blogs,
        },
      },
    });
  };
  return addToShelf;
};

export default useShelf;
