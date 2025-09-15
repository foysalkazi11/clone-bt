import { ApolloClient, useLazyQuery } from "@apollo/client";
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
    async (updatedContent: any, client: ApolloClient<any>) => {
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

        try {
          // Directly access message using cache identifier
          // Apollo typically stores objects as "TypeName:id"
          const messageCacheId = cache.identify({
            __typename: "Message",
            _id: messageId,
          });

          if (!messageCacheId) {
            console.log(`Message with ID ${messageId} not found in cache`);
            return;
          }

          console.log("Directly updating message in cache...");

          // Update the message's files array directly
          cache.modify({
            id: messageCacheId,
            fields: {
              files: (
                existingFiles: readonly MediaDataTypeReference[] = [],
                { readField },
              ) => {
                return existingFiles.map((fileRef: MediaDataTypeReference) => {
                  const currentFileId = readField("_id", fileRef);

                  if (currentFileId === fileId) {
                    // Update the MediaDataType with new thumbnail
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
                });
              },
            },
          });

          console.log("Successfully updated cache");
        } catch (cacheError) {
          console.error("Error updating cache:", cacheError);
        }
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
