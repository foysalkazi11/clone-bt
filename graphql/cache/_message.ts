import { ApolloCache } from "@apollo/client";
import { GET_CONVERSATION } from "@graphql/message.graphql";
import { ParticipantFragment } from "@type/graphql";

/** To add chat to the conversation list */
export const addConversation = (cache: ApolloCache<object>, space: string, conversation: ParticipantFragment) => {
  const conversations = cache.readQuery({
    query: GET_CONVERSATION,
    variables: {
      space,
    },
  });
  if (!conversations) return;

  // To check if the conversation already exists and if exist we are modifying immidiately to reduce time complexity
  let isExisting = false;
  const modifiedChats = conversations.listChatsUsers?.participants?.map((member) => {
    if (member?.user?._id === conversation.user?._id) {
      isExisting = true;
      return { ...member, ...conversation };
    } else {
      return member;
    }
  });
  console.log(modifiedChats);

  cache.writeQuery({
    query: GET_CONVERSATION,
    variables: {
      space,
    },
    data: {
      listChatsUsers: {
        ...conversations.listChatsUsers,
        participants: isExisting ? modifiedChats : [...conversations.listChatsUsers.participants, conversation],
      },
    },
  });
};
