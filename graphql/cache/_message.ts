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
    myself: string;
  },
) => {
  const { space, room } = properties;
  console.log(message);
  // // const results = cache.readQuery({
  // //   query: GET_CONVERSATION,
  // //   variables: {
  // //     input: {
  // //       space,
  // //       room,
  // //       limit: 10,
  // //       nextToken: "",
  // //     },
  // //   },
  // // });
  // // console.log(results);

  // // if (!results) return;

  // const conversations = results.listChatData.participants || [];

  // To check if the conversation already exists and if exist we are modifying immidiately to reduce time complexity
  // const modifiedChats = [] as ConversationFragment[];
  // const modifiedChats = conversations.listChatData.participants?.map(
  //   (participant) => {
  //     const participantId =
  //       participant.receiverId === myself
  //         ? participant.senderId
  //         : participant.receiverId;

  //     if (otherSelf === participantId) {
  //       isExisting = true;
  //       return {
  //         __typename: message.__typename,
  //         _id: message._id,
  //         senderId: message.senderId,
  //         senderInfo: message.senderInfo,
  //         receiverId: message.receiverId,
  //         receiverInfo: message.receiverInfo,
  //         createdAt: message.createdAt,
  //         plainContent: message.plainContent,
  //       };
  //     } else {
  //       return participant;
  //     }
  //   },
  // );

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
        (conversation) => conversation._id !== message._id,
      );
      return {
        ...data,
        listChatData: {
          ...data.listChatData,
          participants: [...existingConversations, message],
        },
      };
    },
  );

  // cache.writeQuery({
  //   query: GET_CONVERSATION,
  //   variables: {
  //     input: {
  //       space: showAll ? "home" : ( ?? ""),
  //       room: showAll ? "" : params.room !== "room" ? params.room : "",
  //       limit: 10,
  //       nextToken: "",
  //     },
  //   },
  //   data: {
  //     listChatsUsers: {
  //       ...conversations.listChatsUsers,
  //       participants: isExisting
  //         ? modifiedChats
  //         : [...conversations.listChatsUsers.participants, message],
  //     },
  //   },
  // });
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
          { readField, toReference, storeFieldName },
        ) => {
          //storeFieldName can be use to modify data in the cache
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
