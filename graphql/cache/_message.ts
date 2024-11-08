import { ApolloCache, Reference } from "@apollo/client";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import { ConversationFragment, DirectMessageFragment } from "@type/graphql";

export const QUERY_POLICIES = {
  listChatsUsers: {
    keyArgs: ["space"],
  },
  listDirectMessagesForAUser: {
    keyArgs: [
      "$space",
      "$user",
      "$room",
      "$messageId",
      "$chatId",
      "$messageId",
      "$order",
      "$searchTerm",
      "$fileType",
      "$userId",
      "$mediaType",
      "$mediaId",
      "$parentId",
      "$blogId",
    ],
    merge(existing: any, incoming: any, { args }: any) {
      if (args.input.parentId) {
        return [];
      }
      const items = existing?.items || [];
      const newItems = {
        ...incoming,
        ...(args?.input?.prevToken
          ? {
              prevToken: incoming.prevToken,
              nextToken: existing.nextToken,
            }
          : {}),
        ...(args?.input?.nextToken
          ? {
              nextToken: incoming.nextToken,
              prevToken: existing.prevToken,
            }
          : {}),
        items: args?.input?.nextToken
          ? [...items, ...incoming.items]
          : [...incoming.items, ...items],
      };
      return newItems;
    },
  },
};

/** To add chat to the conversation list */
export const addConversation = (
  cache: ApolloCache<object>,
  message: ConversationFragment,
  properties: {
    space: string;
    room: string;
    myself?: string;
  },
) => {
  const { space, room } = properties;
  cache.updateQuery(
    {
      query: GET_CONVERSATION,
      variables: {
        input: {
          space,
          room,
          limit: 10,
          nextToken: "",
        },
      },
    },
    (data) => {
      if (!data) return;
      let existingConversations = data.listChatData.participants.filter(
        (conversation) => conversation.chatId !== message.chatId,
      );
      return {
        ...data,
        listChatData: {
          ...data.listChatData,
          participants: [message, ...existingConversations],
        },
      };
    },
  );
};

export function addDirectMessageToThread(
  cache: ApolloCache<object>,
  message: DirectMessageFragment,
) {
  const cacheId = cache.identify(message);
  if (!cacheId) return;

  if (message.parentId === "") {
    // Updating the cache for direct posts
    cache.modify({
      fields: {
        listDirectMessagesForAUser: (
          prevMessages,
          { readField, toReference },
        ) => {
          // So that it doesn't add the same message to other conversations
          if (prevMessages.chatId !== message.chatId) return;
          // Checking if there is any message with this id already exists
          const isExisting = prevMessages?.items.some(
            (ref: Reference) => readField("_id", ref) === message._id,
          );
          if (isExisting) return;

          return {
            ...prevMessages,
            items: [toReference(cacheId), ...prevMessages.items],
          };
        },
      },
    });
  } else {
    // Updating the cache for replies
    cache.modify({
      id: `${message?.__typename}:${message?.parentId}`,
      fields: {
        // totalReplies: (prev) => prev + 1,
        replies(prevReplies = [], { toReference, readField }) {
          const isExisting = prevReplies?.some(
            (ref: Reference) => readField("_id", ref) === message._id,
          );
          if (isExisting) return;
          return [...prevReplies, toReference(cacheId)];
        },
      },
    });
  }
}
