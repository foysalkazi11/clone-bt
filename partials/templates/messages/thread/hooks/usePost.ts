import { ApolloCache, useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import { addCommentToMedia, addMessageToThread } from "@graphql/cache/_thread";
import { CREATE_POST, EDIT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { cache, useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";
import { useRoom } from "context/Room.context";
import { DirectMessageFragment, MessageInput } from "@type/graphql";
import { CREATE_DIRECT_MESSAGE } from "@graphql/direct-message.graphql";
import {
  addConversation,
  addDirectMessageToThread,
} from "@graphql/cache/_message";
import { useParams } from "next/navigation";
import { uniqueId } from "lodash";
import isEmpty from "../utils/isEmpty";

interface IUsePost {
  selected: TSelectedMessage;
  receiver?: string | undefined;
  memberId?: string | undefined;
  messagePointer?: string | undefined;
  mediaId?: string;
  blogId?: string;
  meetup?: string;
  chatId?: string;
}
const usePostMessage = (onReset: () => void, data: IUsePost) => {
  const {
    receiver,
    selected,
    mediaId = "",
    blogId = "",
    meetup = "",
    chatId = "",
  } = data;
  const { id, name } = useUser();
  const { id: spaceId } = useSpace();
  const { roomSlug } = useRoom();
  // const { profile } = useParams<{ profile: string }>();

  const [postMessage] = useMutation(CREATE_DIRECT_MESSAGE, {
    update(cache, { data }) {
      if (!data || !data?.createDirectMessage) return;
      const message = data?.createDirectMessage;
      addDirectMessageToThread(cache, message);
      addConversation(
        cache,
        {
          __typename: "ChatData",
          _id: data?.createDirectMessage._id,
          senderId: id,
          plainContent: message.content,
          createdAt: message.createdAt,
          chatInfo: message.chatInfo,
        },
        {
          space: spaceId,
          room: roomSlug,
        },
      );
    },
  });
  const [editMessage] = useMutation(EDIT_POST);

  const handlePost = useCallback(
    async (content: MessageContent, editId: string) => {
      if (isEmpty(content)) return;
      const createdAt = getTimestamp();
      const optimisticPost: DirectMessageFragment = {
        __typename: "Message",
        createdAt,
        _id: uniqueId(),
        content: content.content,
        files: [],
        links: [],
        replySiblingParentId:
          selected.sibling !== null
            ? {
                __typename: selected.sibling.__typename,
                senderInfo: selected.sibling.senderInfo,
              }
            : null,
        emojis: [],
        senderId: id,
        senderInfo: {
          _id: id,
          displayName: name,
          __typename: "UserProfile",
        },
        tenantId: "",
        parentId: selected.parent?._id ?? "",
        totalReplies: 0,
        chatId: chatId,
        chatInfo: null,
        replies: [],
      };

      if (editId !== "") {
        editMessage({
          variables: {
            input: { ...content, _id: editId },
          },
          // optimisticResponse: {
          //   editAMessage: optimisticPost,
          // },
        });
      } else {
        console.log("INput from hook", { selected });
        postMessage({
          variables: {
            input: {
              chatId,
              receiverId: receiver,
              mediaId,
              blogId,
              meetId: meetup,
              space: spaceId,
              room: roomSlug,
              parentId: selected.parent?._id,
              replySiblingParentId: selected.sibling?._id,
              ...content,
            },
          },
          optimisticResponse: {
            createDirectMessage: optimisticPost,
          },
        });
      }
      onReset();
    },
    [
      selected.sibling,
      selected.parent?._id,
      id,
      name,
      receiver,
      spaceId,
      roomSlug,
      onReset,
      editMessage,
      postMessage,
      mediaId,
      blogId,
      meetup,
      chatId,
    ],
  );
  return handlePost;
};

export default usePostMessage;
