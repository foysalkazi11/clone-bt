import {
  Reference,
  useApolloClient,
  useMutation,
  useQuery,
} from "@apollo/client";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import { GET_ARCHIVES, UPDATE_SHELF } from "@graphql/shelf.graphql";
import {
  AddOrRemoveBlogsToASpaceArchiveInput,
  GetArchivesQuery,
  MediaDataType,
} from "@type/graphql";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import { TNewMediaData, useUpdateShelfDate } from "./useCreateNewMediaData";

interface AddToShelf {
  files: string[];
  archiveId: string;
  spaceId: string;
}
const useShelf = (shelves: GetArchivesQuery["getAllSpaceArchives"] | null) => {
  const [updateShelf] = useMutation(UPDATE_SHELF, {
    // onCompleted() {
    //   toastSuccess("Added to shelf");
    // },
  });
  const toggleShelf = async (
    input: AddOrRemoveBlogsToASpaceArchiveInput,
    action: "ADD" | "REMOVE" = "ADD",
    media: TNewMediaData = [],
  ) => {
    const { files, archiveId, spaceId = "" } = input;
    const tostId = notificationLoading();
    const updateShelfData = useUpdateShelfDate();
    try {
      await updateShelf({
        variables: {
          input,
        },
        update(client) {
          if (files?.[0]) {
            //cache.identify({ __typename: "Message", _id: messageId }),
            const cacheId = client.identify(media[0]);

            if (!cacheId) return;
            if (action) {
              // remove media from shelf
              client.modify({
                fields: {
                  getAllMediaDataByArchiveId: (
                    prevMessages,
                    { readField, toReference, storeFieldName },
                  ) => {
                    //storeFieldName can be use to modify data in the cache
                    // Checking if there is any message with this id already exists
                    const isExisting = prevMessages?.mediaData.some(
                      (ref: Reference) =>
                        readField("_id", ref) === files[0]._id,
                    );
                    if (isExisting) {
                      return {
                        ...prevMessages,
                        total: prevMessages?.total - 1,
                        mediaData: prevMessages?.mediaData.filter(
                          (ref: Reference) =>
                            readField("_id", ref) !== files[0]._id,
                        ),
                      };
                    } else {
                      return {
                        ...prevMessages,
                        total: prevMessages?.total + 1,
                        mediaData: [
                          ...prevMessages.mediaData,
                          toReference(cacheId),
                        ],
                      };
                    }
                  },
                },
              });
            }
            // update shelf item
            client.writeQuery({
              query: GET_ARCHIVES,
              variables: { spaceId: spaceId || "" },
              data: {
                //@ts-ignore
                getAllSpaceArchives:
                  shelves?.map((archive) =>
                    archive._id === archiveId
                      ? {
                          ...archive,
                          files: archive?.files?.includes(
                            files?.[0]._id || "", // was file[0]?.mediaId before,
                          )
                            ? archive.files?.filter(
                                (file) => file !== files?.[0]._id || "", // was file[0]?.mediaId before,
                              )
                            : [
                                ...(archive?.files || []),
                                ...(files?.map((file) => file?._id) || []), // was file[0]?.mediaId before,
                              ],
                        }
                      : archive,
                  ) || [],
              },
            });
            // add media to shelf
            // if (action === "ADD") {
            //   updateShelfData(archiveId, client, media);
            // }
          }
        },
      });
      notificationUpdate(tostId, "Updated successfully", "success");
    } catch (error) {
      notificationUpdate(tostId, "Failed to update", "error");
    }
  };
  return toggleShelf;
};

export default useShelf;

export const useShelves = () => {
  const { id: spaceId } = useSpace();
  const { slug: roomId } = useRoom();

  // const client = useApolloClient();

  let variables: {
    spaceId: string;
    roomId?: string;
  } = { spaceId };
  if (roomId) {
    variables.roomId = roomId;
  }
  const { data } = useQuery(GET_ARCHIVES, { variables });

  // const shelves = client.readQuery({
  //   query: GET_ARCHIVES,
  //   variables,
  // });
  return data?.getAllSpaceArchives || [];
};
