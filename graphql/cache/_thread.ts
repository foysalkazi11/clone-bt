import { ApolloCache, Reference } from "@apollo/client";

export function addMessageToThread(
  cache: ApolloCache<object>,
  message: Message,
) {
  const cacheId = cache.identify(message);
  if (!cacheId) return;
  console.log(message, cacheId);
  if (message.parentId === "") {
    // Updating the cache for direct posts
    cache.modify({
      fields: {
        listMessagesForSpace: (prevMessages, { readField, toReference }) => {
          // Checking if there is any message with this id already exists
          const isExisting = prevMessages?.items.some(
            (ref: Reference) => readField("_id", ref) === message._id,
          );
          if (isExisting) {
            return prevMessages;
          } else {
            return {
              ...prevMessages,
              items: [toReference(cacheId), ...prevMessages.items],
            };
          }
        },
      },
    });
  } else {
    // Updating the cache for replies
    cache.modify({
      id: `${message?.__typename}:${message?.parentId}`,
      fields: {
        totalReplies: (prev) => prev + 1,
        replies(prevReplies = [], { toReference }) {
          return [...prevReplies, toReference(cacheId)];
        },
      },
    });
  }
}

export function editMessageToThread(
  cache: ApolloCache<object>,
  message: Message,
) {}
