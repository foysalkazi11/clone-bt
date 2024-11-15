import { useMutation } from "@apollo/client";
import { START_CONVERSATION } from "@graphql/direct-message.graphql";
import { ChatHistoryEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const useStartConversation = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const { id } = useUser();
  const [createChat, { loading }] = useMutation(START_CONVERSATION);
  async function startConversation(
    userIds: string[],
    chatHistory?: ChatHistoryEnum,
    prevChatId?: string,
    conversationName?: string,
  ) {
    const { data } = await createChat({
      variables: {
        input: {
          userIds: [id, ...userIds],
          chatHistory: chatHistory || ChatHistoryEnum.None,
          chatUserName: conversationName,
          previousChatId: prevChatId,
        },
      },
    });
    if (!data?.createNewChat) {
      return;
    }
    router.push(
      navigation.toSpace({
        space: "home",
        page: routes.library.messages,
        extension: [
          data?.createNewChat,
          "conversation",
          routes.library.participants,
        ],
      }),
    );
  }
  return { startConversation, loading };
};

export default useStartConversation;

export const useCreateChatId = () => {
  const [createChat] = useMutation(START_CONVERSATION);
  const { id } = useUser();

  async function handleCreateChatId(userIds: string[]) {
    const { data } = await createChat({
      variables: {
        input: { userIds: [...userIds, id], chatHistory: ChatHistoryEnum.None },
      },
    });
    return data;
  }
  return handleCreateChatId;
};
