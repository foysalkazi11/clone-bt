import { Reference, useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { notificationLoading, notificationUpdate } from "library/notification";
import {
  GET_ADD_SHELF_SUGGESTION,
  GET_ARCHIVES,
  GET_ARCHIVES_GLOBAL,
  UPDATE_SHELF,
} from "@graphql/shelf.graphql";
import {
  AddOrRemoveBlogsToASpaceArchiveInput,
  GetArchivesQuery,
  MediaContentFragment,
} from "@type/graphql";
import { TNewMediaData } from "./useCreateNewMediaData";
import { useParams, useSearchParams } from "next/navigation";
import { useMeetupContext } from "context/Meetup.context";
import { useMemo } from "react";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useUser } from "context/Auth.context";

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
    media: MediaContentFragment[] = [],
  ) => {
    const { files, archiveId, spaceId = "" } = input;
    const tostId = notificationLoading();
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
              variables: { input: { spaceId: spaceId || "" } },
              data: {
                //@ts-ignore
                getAllSpaceArchives:
                  shelves?.map(({ archiveInfo: archive }) =>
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
  const { space, room, profile, meetup } = useParams<Params>();
  const searchParams = useSearchParams();
  const params = useParams();
  const isRoom = room !== "room";
  const { scheduleMeetId } = useMeetupContext();
  const chatId = searchParams.get("chatId");
  const { id: userId } = useUser();

  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        tenantId: params?.tenant as string,
        spaceId: space,
        personalMessageId: params.chat || chatId ? userId : "",
        roomSlug: isRoom ? room : "",
        meetId: scheduleMeetId,
      },
    },
    skip: !userId,
  });
  const { data: archiveGlobalData } = useQuery(GET_ARCHIVES_GLOBAL, {
    variables: {
      input: {
        spaceId: space,
        personalMessageId: params.chat || chatId ? userId : "",
        roomSlug: isRoom ? room : "",
        meetId: scheduleMeetId,
        tenantId: params?.tenant as string,
      },
    },
    skip: userId ? true : false,
  });
  // console.log({
  //   archiveRegular: data?.getAllSpaceArchives,
  //   archiveGlobal: archiveGlobalData?.getAllSpaceArchivesGlobal,
  // });

  return userId
    ? data?.getAllSpaceArchives || []
    : archiveGlobalData?.getAllSpaceArchivesGlobal || [];
};

export const useShelfSuggestions = () => {
  const shelves = useShelves();
  const addToShelf = useShelf(shelves);
  const [getSuggestion] = useLazyQuery(GET_ADD_SHELF_SUGGESTION);
  const getShelves = (mediaId: string) => {
    return getSuggestion({
      variables: {
        checkExistenceOfAMediaInShelvesInput2: {
          mediaId: "",
          shelves: shelves.map((shelf) => shelf._id),
        },
      },
    });
  };
  return [getShelves, addToShelf] as const;
};
