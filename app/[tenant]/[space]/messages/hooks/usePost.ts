import { useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { addConversation } from "@graphql/cache/_message";
import { POST_DIRECT_MESSAGE } from "@graphql/message.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";

const usePost = (
  receiverId: string,
  receiverName: string,
  onReset: () => void,
) => {
  const { id: userId, name, image } = useUser();
  const { id: space } = useSpace();
  const [postMessage] = useMutation(POST_DIRECT_MESSAGE, {
    update(cache, { data }) {
      if (!data || !data?.createUserMessage) return;

      const cacheId = cache.identify(data.createUserMessage);
      if (!cacheId) return;

      cache.modify({
        fields: {
          listMessagesForUser: (prevMessages = [], { toReference }) => ({
            ...prevMessages,
            items: [toReference(cacheId), ...prevMessages.items],
          }),
        },
      });

      const chat = data?.createUserMessage;
      addConversation(cache, space, {
        message: {
          __typename: "Message",
          content: chat.content,
          createdAt: chat.createdAt,
          receiverId: chat.receiverId,
          senderId: chat.senderId,
        },
        user: chat.receiverProfile,
        targetUserId: userId,
        space,
      });
    },
  });

  const handlePost = useCallback(
    async (content: MessageContent) => {
      const createdAt = getTimestamp();
      await postMessage({
        variables: {
          input: {
            space,
            receiverId,
            content: content.content,
            images: content.images,
            mentions: content.mentions,
          },
        },
        optimisticResponse: {
          createUserMessage: {
            createdAt,
            _id: "UNKNOWN" + createdAt,
            content: content.content,
            images: content.images,
            link: null,
            files: [],
            senderProfile: {
              _id: userId,
              displayName: name,
              image: image,
              __typename: "UserProfile",
            },
            receiverProfile: {
              _id: receiverId,
              displayName: receiverName,
              image: "",
              __typename: "UserProfile",
            },
            isPinned: false,
            space: space,
            receiverId: receiverId,
            senderId: userId,
            __typename: "Message",
            emojis: [],
          },
        },
      });
      onReset();
    },
    [
      image,
      name,
      onReset,
      postMessage,
      receiverId,
      receiverName,
      space,
      userId,
    ],
  );
  return handlePost;
};

export default usePost;
