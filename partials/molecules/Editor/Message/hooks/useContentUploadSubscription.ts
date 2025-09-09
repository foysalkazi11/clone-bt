import { useLazyQuery } from "@apollo/client";
import { GET_MESSAGE_ID_BY_MEDIA_ID } from "@graphql/thread.graphql";
import { ContentFragment, MessageConnection } from "@type/graphql";
import { Reference, gql } from "@apollo/client";
import { useCallback } from "react";

// Type aliases for better readability
type MediaDataTypeReference = Reference;
type MessageReference = Reference;

interface UseContentUploadSubscriptionProps {
  contents: ContentFragment[];
  setContents: React.Dispatch<React.SetStateAction<ContentFragment[]>>;
  setContentsWithSubscriptions: React.Dispatch<
    React.SetStateAction<ContentFragment[]>
  >;
}

export const useContentUploadSubscription = ({
  contents,
  setContents,
  setContentsWithSubscriptions,
}: UseContentUploadSubscriptionProps) => {
  const [getMessageIdFromMediaId] = useLazyQuery(GET_MESSAGE_ID_BY_MEDIA_ID);

  // Create a callback to handle thumbnail updates
  const handleThumbnailUpdate = useCallback(
    async (updatedContent: any, client: any) => {
      const thumbnail = updatedContent.thumbnail || updatedContent.image;
      const fileId = updatedContent?._id;

      if (!fileId) return;

      // Update local state
      setContents((prevContents) =>
        prevContents.map((c) =>
          c._id === fileId
            ? {
                ...c,
                image: thumbnail,
                loading: false,
              }
            : c,
        ),
      );

      // Remove from subscription state once thumbnail is updated
      setContentsWithSubscriptions((prevSubscriptions) =>
        prevSubscriptions.filter((c) => c._id !== fileId),
      );

      try {
        const getMessageIdFromMediaIdResponse = await getMessageIdFromMediaId({
          variables: { mediaId: fileId },
        });
        const messageId =
          getMessageIdFromMediaIdResponse?.data?.getMessageIdFromMediaId;
        if (!messageId) return;

        //console.log({ messageId, fileId, thumbnail });

        const cache = client.cache;
        if (!cache) return;

        cache.modify({
          fields: {
            listMessagesForSpace: (
              existingData: Reference | MessageConnection,
              {
                readField,
              }: { readField: (fieldName: string, from?: Reference) => any },
            ) => {
              // Check if existingData is a Reference (single item) or MessageConnection
              if (
                !existingData ||
                (typeof existingData === "object" && "__ref" in existingData)
              ) {
                console.log("No existing data or items found in cache");
                return existingData;
              }

              const messageConnection = existingData as MessageConnection;
              if (!messageConnection.items) {
                console.log("No items found in message connection");
                return existingData;
              }

              //console.log({ existingData, messageId, fileId, thumbnail });

              // Find the message by messageId
              // messageConnection.items contains references to Message objects
              const messageRef = (
                messageConnection.items as MessageReference[]
              ).find(
                (ref: MessageReference) => readField("_id", ref) === messageId,
              );

              if (!messageRef) {
                console.log(`Message with ID ${messageId} not found in cache`);
                return existingData;
              }

              console.log("Found message in cache, updating files...");

              try {
                // Update the message's files array
                // files field contains references to MediaDataType objects
                cache.modify({
                  id: cache.identify(messageRef),
                  fields: {
                    files: (
                      existingFiles: readonly MediaDataTypeReference[] = [],
                    ) => {
                      // console.log(
                      //   `Found ${existingFiles.length} files in message`,
                      // );
                      return existingFiles.map(
                        (fileRef: MediaDataTypeReference) => {
                          const currentFileId = readField("_id", fileRef);

                          if (currentFileId === fileId) {
                            // console.log(
                            //   `Updating file ${fileId} with thumbnail: ${thumbnail}`,
                            // );
                            // Update the MediaDataType with new thumbnail using cache.writeFragment
                            cache.writeFragment({
                              id: cache.identify(fileRef),
                              fragment: gql`
                                fragment FileUpdate on MediaDataType {
                                  thumbnail
                                  image
                                  loading
                                }
                              `,
                              data: {
                                thumbnail,
                                image: thumbnail,
                                loading: false,
                              },
                            });
                          }

                          return fileRef;
                        },
                      );
                    },
                  },
                });
                console.log("Successfully updated cache");
              } catch (cacheError) {
                console.error("Error updating cache:", cacheError);
              }

              return existingData;
            },
          },
        });
      } catch (error) {
        console.log({ error });
      }
    },
    [getMessageIdFromMediaId, setContents, setContentsWithSubscriptions],
  );

  // Create subscriptions for each content item
  // We'll use a different approach - create individual subscription components
  // This hook will return the subscription logic that can be used in the parent
  return {
    handleThumbnailUpdate,
    // Return content IDs for individual subscriptions
    contentIds: contents.map((content) => content._id).filter(Boolean),
  };
};
