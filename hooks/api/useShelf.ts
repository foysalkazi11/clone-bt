import { useMutation } from "@apollo/client";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import { GET_ARCHIVES, UPDATE_SHELF } from "@graphql/archive.graphql";
import {
  AddOrRemoveBlogsToASpaceArchiveInput,
  GetArchivesQuery,
} from "@type/graphql";
import { toastSuccess } from "library/toast";

interface AddToShelf {
  files: string[];
  archiveId: string;
  spaceId: string;
}
const useShelf = (shelves: GetArchivesQuery | null) => {
  const [updateShelf] = useMutation(UPDATE_SHELF, {
    // onCompleted() {
    //   toastSuccess("Added to shelf");
    // },
  });
  const addToShelf = async (input: AddOrRemoveBlogsToASpaceArchiveInput) => {
    const { files, archiveId, spaceId = "" } = input;
    const tostId = notificationLoading();
    try {
      await updateShelf({
        variables: {
          input,
        },
        update(client) {
          client.writeQuery({
            query: GET_ARCHIVES,
            variables: { spaceId: spaceId || "" },
            data: {
              getAllSpaceArchives:
                shelves?.getAllSpaceArchives.map((archive) =>
                  archive._id === archiveId
                    ? {
                        ...archive,
                        files: archive?.files?.includes(
                          files?.[0].mediaId || "",
                        )
                          ? archive.files?.filter(
                              (file) => file !== files?.[0].mediaId || "",
                            )
                          : [
                              ...(archive.files || []),
                              ...(files?.map((file) => file?.mediaId) || []),
                            ],
                      }
                    : archive,
                ) || [],
            },
          });
        },
      });
      notificationUpdate(tostId, "Updated successfully", "success");
    } catch (error) {
      notificationUpdate(tostId, "Failed to update", "error");
    }
  };
  return addToShelf;
};

export default useShelf;
