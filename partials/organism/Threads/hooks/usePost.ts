import { useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TThreadReply } from "@atomic/molecules/Post/Post.component";
import { addMessageToThread } from "@graphql/cache/_thread";
import { CREATE_POST, EDIT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "hooks/useSpace";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";

const usePostMessage = (reply: TThreadReply) => {
  const { id, name, image } = useUser();
  const { space, id: spaceId } = useSpace();

  const [postMessage] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      addMessageToThread(cache, data?.createMessage);
    },
  });
  const [editMessage] = useMutation(EDIT_POST);

  const handlePost = useCallback(
    async (content: MessageContent, editId: string) => {
      if (content.files.some((file) => file.loading)) return;
      if (content.images.some((image) => image.loading)) return;

      const createdAt = getTimestamp();
      const files = content.files.map((file) => ({
        type: file.type,
        name: file.name,
        url: file.url,
      }));
      const images = content.images.map((image) => ({
        hash: image.hash,
        url: image.url,
        fileName: image.name,
      }));

      const optimisticPost: Message = {
        createdAt,
        _id: "UNKNOWN" + createdAt,
        space: spaceId,
        content: content.content,
        senderProfile: {
          _id: id,
          displayName: name,
          image: image,
          __typename: "UserProfile",
        },
        images,
        files,
        parentId: reply.parent?._id ?? "",
        isPinned: false,
        totalReplies: 0,
        link: null,
        spaceInfo: {
          slug: spaceId,
          name: space.name,
          spaceType: space.spaceType,
          __typename: "BasicSpace",
        },
        siblingMessage:
          reply.sibling !== null
            ? {
                __typename: reply.sibling.__typename,
                senderProfile: reply.sibling.senderProfile,
              }
            : null,
        __typename: "Message",
        replies: [],
        emojis: [],
      };

      const post = {
        space: spaceId,
        parentId: reply.parent?._id,
        replySiblingId: reply.sibling?._id,
        ...content,
        files,
        images,
      };

      if (editId !== "") {
        editMessage({
          variables: {
            input: { ...post, _id: editId },
          },
          optimisticResponse: {
            editAMessage: optimisticPost,
          },
        });
      } else {
        postMessage({
          variables: {
            input: post,
          },
          optimisticResponse: {
            createMessage: optimisticPost,
          },
        });
      }
      // setReply(DEFAULT_THREAD_REPLY);
      // editorRef.current?.reset();
    },
    [
      editMessage,
      id,
      image,
      name,
      postMessage,
      reply.parent?._id,
      reply.sibling,
      space.name,
      space.spaceType,
      spaceId,
    ],
  );
  return handlePost;
};

export default usePostMessage;
