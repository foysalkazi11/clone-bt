import { ApolloCache } from "@apollo/client";

export function addMessageToThread(
  cache: ApolloCache<object>,
  message: Message,
) {
  const cacheId = cache.identify(message);
  if (!cacheId) return;
  if (message.parentId === "") {
    console.log("Called");
    // Updating the cache for direct posts
    cache.modify({
      fields: {
        listMessagesForSpace: (prevMessages = [], args) => {
          console.log(args);
          return {
            ...prevMessages,
            items: [args.toReference(cacheId), ...prevMessages.items],
          };
        },
      },
    });
  } else {
    // Updating the cache for replies
    cache.modify({
      id: `${message?.__typename}:${message?.parentId}`,
      fields: {
        totalReplies: (prev) => prev + 1,
        replies(prevReplies = [], { toReference, storeFieldName }) {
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
