import { useMutation } from "@apollo/client";
import { GET_ARCHIVES, UPDATE_SHELF } from "@graphql/archive.graphql";
import { GetArchivesQuery } from "@type/graphql";
import { toastSuccess } from "library/toast";

interface AddToShelf {
  files: string[];
  archiveId: string;
  spaceId: string;
}
const useShelf = (shelves: GetArchivesQuery | null) => {
  const [updateShelf] = useMutation(UPDATE_SHELF, {
    onCompleted() {
      toastSuccess("Added to shelf");
    },
  });
  const addToShelf = async (input: AddToShelf) => {
    const { files, archiveId, spaceId } = input;
    await updateShelf({
      variables: {
        input: {
          files: [],
          archiveId,
          spaceId,
        },
      },
      update(client) {
        client.writeQuery({
          query: GET_ARCHIVES,
          variables: { spaceId },
          data: {
            getAllSpaceArchives:
              shelves?.getAllSpaceArchives.map((archive) =>
                archive._id === archiveId
                  ? {
                      ...archive,
                      files: archive?.files?.includes(files?.[0] || "")
                        ? archive.files?.filter(
                            (file) => file !== files?.[0] || "",
                          )
                        : [...(archive.files || []), ...(files || [])],
                    }
                  : archive,
              ) || [],
          },
        });
      },
    });
  };
  return addToShelf;
};

export default useShelf;
