import { ApolloCache, gql, Reference } from "@apollo/client";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import { ConversationFragment, DirectMessageFragment } from "@type/graphql";

const DM_EMOJI_UPDATE_FRAGMENT = gql`
  fragment DMEmojiUpdate on Message {
    emojis {
      name
      emoji
      emojiCode
      emojiCount
      image
      skinTone
      userList {
        userId {
          _id
          displayName
          firstName
          lastName
        }
      }
    }
  }
`;

export const QUERY_POLICIES = {
  listChatsUsers: {
    keyArgs: ["space"],
  },
  listDirectMessagesForAUser: {
    keyArgs: [
      "$space",
      "$room",
      "$chatId",
      "$messageId",
      "$mediaId",
      "$parentId",
    ],
    merge(existing: any, incoming: any, { args }: any) {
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
          notSeenOnly: false,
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

  if (message.emojis !== undefined) {
    const existingDm = cache.readFragment<{ emojis: typeof message.emojis }>({
      id: cacheId,
      fragment: DM_EMOJI_UPDATE_FRAGMENT,
    });
    const safeEmojis =
      message.emojis && message.emojis.length > 0
        ? message.emojis
        : existingDm?.emojis?.length
          ? existingDm.emojis
          : message.emojis;
    cache.writeFragment({
      id: cacheId,
      fragment: DM_EMOJI_UPDATE_FRAGMENT,
      data: { emojis: safeEmojis },
    });
  }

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
          return [...prevReplies, message];
        },
      },
    });
  }
}
