import { ApolloCache } from "@apollo/client";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import { ConversationFragment } from "@type/graphql";

export const QUERY_POLICIES = {
  listChatsUsers: {
    keyArgs: ["space"],
  },
};

/** To add chat to the conversation list */
export const addConversation = (
  cache: ApolloCache<object>,
  space: string,
  conversation: ConversationFragment,
) => {
  const conversations = cache.readQuery({
    query: GET_CONVERSATION,
    variables: {
      input: {
        space,
        nextToken: "",
        limit: 10,
        remainingUsers: [],
        room: "",
      },
    },
  });
  if (!conversations) return;

  // To check if the conversation already exists and if exist we are modifying immidiately to reduce time complexity
  let isExisting = false;
  const modifiedChats = conversations.listChatsUsers?.participants?.map(
    (member) => {
      // if (member?.receiverInfo?._id === conversation.receiverInfo?._id) {
      //   isExisting = true;
      //   return { ...member, ...conversation };
      // } else {
      //   return member;
      // }
      return member;
    },
  );

  cache.writeQuery({
    query: GET_CONVERSATION,
    variables: {
      input: {
        space,
        nextToken: conversations.listChatsUsers.nextToken,
        limit: 10,
        remainingUsers: [],
        room: "",
      },
    },
    data: {
      listChatsUsers: {
        ...conversations.listChatsUsers,
        participants: isExisting
          ? modifiedChats
          : [...conversations.listChatsUsers.participants, conversation],
      },
    },
  });
};
