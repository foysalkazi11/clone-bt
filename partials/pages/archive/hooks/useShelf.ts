import { Reference, useMutation, useQuery } from "@apollo/client";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import { GET_ARCHIVES, UPDATE_SHELF } from "@graphql/shelf.graphql";
import {
  AddOrRemoveBlogsToASpaceArchiveInput,
  GetArchivesQuery,
  MediaContentFragment,
} from "@type/graphql";

type ToggleShelf = {
  // shelves: GetArchivesQuery["getAllSpaceArchives"] | null;
};
const useShelf = (args: ToggleShelf) => {
  // const { shelves } = args;
  const [updateShelf] = useMutation(UPDATE_SHELF);

  const toggleShelf = async (
    input: AddOrRemoveBlogsToASpaceArchiveInput,
    action: "ADD" | "REMOVE" = "ADD",
    media: MediaContentFragment[] = [],
  ) => {
    const { files, archiveId, spaceId = "" } = input;
    const toastId = notificationLoading();
    try {
      await updateShelf({
        variables: {
          input,
        },
        // update(client) {
        //   if (!files?.[0]) return;

        //   const cacheId = client.identify(media[0]);
        //   if (!cacheId) return;

        //   // remove media from shelf
        //   if (action) {
        //     client.modify({
        //       fields: {
        //         getAllMediaDataByArchiveId: (
        //           prevContents,
        //           { readField, toReference, storeFieldName },
        //         ) => {
        //           //storeFieldName can be use to modify data in the cache
        //           // Checking if there is any message with this id already exists
        //           const isExisting = prevContents?.mediaData.some(
        //             (ref: Reference) => readField("_id", ref) === files[0]._id,
        //           );
        //           if (isExisting) {
        //             return {
        //               ...prevMessages,
        //               total: prevMessages?.total - 1,
        //               mediaData: prevMessages?.mediaData.filter(
        //                 (ref: Reference) =>
        //                   readField("_id", ref) !== files[0]._id,
        //               ),
        //             };
        //           } else {
        //             return {
        //               ...prevMessages,
        //               total: prevMessages?.total + 1,
        //               mediaData: [
        //                 ...prevMessages.mediaData,
        //                 toReference(cacheId),
        //               ],
        //             };
        //           }
        //         },
        //       },
        //     });
        //   }
        //   // update shelf item
        //   // client.writeQuery({
        //   //   query: GET_ARCHIVES,
        //   //   variables: { spaceId: spaceId || "" },
        //   //   data: {
        //   //     //@ts-ignore
        //   //     getAllSpaceArchives:
        //   //       shelves?.map(({ archiveInfo: archive }) =>
        //   //         archive._id === archiveId
        //   //           ? {
        //   //               ...archive,
        //   //               files: archive?.files?.includes(
        //   //                 files?.[0]._id || "", // was file[0]?.mediaId before,
        //   //               )
        //   //                 ? archive.files?.filter(
        //   //                     (file) => file !== files?.[0]._id || "", // was file[0]?.mediaId before,
        //   //                   )
        //   //                 : [
        //   //                     ...(archive?.files || []),
        //   //                     ...(files?.map((file) => file?._id) || []), // was file[0]?.mediaId before,
        //   //                   ],
        //   //             }
        //   //           : archive,
        //   //       ) || [],
        //   //   },
        //   // });
        // },
      });
      notificationUpdate(toastId, "Updated successfully", "success");
    } catch (error) {
      notificationUpdate(toastId, "Failed to update", "error");
    }
  };
  return toggleShelf;
};

export default useShelf;
