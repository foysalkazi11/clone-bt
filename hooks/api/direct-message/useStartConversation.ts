import { useMutation } from "@apollo/client";
import { START_CONVERSATION } from "@graphql/direct-message.graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const useStartConversation = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const [createChat] = useMutation(START_CONVERSATION);
  async function startConversation(userIds: string[]) {
    const { data } = await createChat({ variables: { userIds } });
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
  }
  return startConversation;
};

export default useStartConversation;
