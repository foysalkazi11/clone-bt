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
  async function startConversation(chatId: string, userIds: string[]) {
    await createChat({ variables: { userIds } });
    router.push(
      navigation.toSpace({
        page: routes.library.participants,
        extension: [chatId, routes.library.participants],
      }),
    );
  }
  return startConversation;
};

export default useStartConversation;
