import { useMutation } from "@apollo/client";
import { START_CONVERSATION } from "@graphql/direct-message.graphql";
import { ChatHistoryEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import routes from "routes";

const useStartConversation = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const isMd = useMediaQuery("sm");
  const { id } = useUser();
  const [createChat, { loading }] = useMutation(START_CONVERSATION);
  const { closePanel } = usePanel();
  async function startConversation(
    userIds: string[],
    chatHistory?: ChatHistoryEnum,
    prevChatId?: string,
    conversationName?: string,
  ) {
    const { data } = await createChat({
      variables: {
        input: {
          userIds: [...new Set([id, ...userIds])],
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
        page: routes.library.messages,
        extension: [
          data?.createNewChat,
          "conversation",
          routes.library.participants,
        ],
      }),
    );
    if (isMd) {
      closePanel("right");
    }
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
