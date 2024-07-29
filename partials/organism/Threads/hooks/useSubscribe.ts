import { useApolloClient } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import { SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import pushNotification from "utils/ui/pushNotification";

const useSubscribe = (subscribeToMore: any) => {
  const { id: space } = useSpace();
  const { id } = useUser();
  const { cache } = useApolloClient();
  const onSubscribe = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // For my own message cache shouldn't update for websocket ping
        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        console.log(message);
        // addMessageToThread(cache, message);
      },
    });
  };
  return onSubscribe;
};

export default useSubscribe;
