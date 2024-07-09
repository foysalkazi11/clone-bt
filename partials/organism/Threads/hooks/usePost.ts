import { useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import { addMessageToThread } from "@graphql/cache/_thread";
import { CREATE_POST, EDIT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import getTimestamp from "utils/date/getTimestamp";

const usePostMessage = (selected: TSelectedMessage, onReset: () => void) => {
  const { id, name, image } = useUser();
  const { space, id: spaceId } = useSpace();

  const searchParams = useSearchParams();
  const room = searchParams.get(SearchParams.ROOM) ?? "";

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

      console.log(content.files);

      const createdAt = getTimestamp();
      const files = content.files.map((file) => ({
        type: file.type,
        name: file.name,
        url: file.url,
        thumbnail: file.thumbnail,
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
        parentId: selected.parent?._id ?? "",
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
          selected.sibling !== null
            ? {
                __typename: selected.sibling.__typename,
                senderProfile: selected.sibling.senderProfile,
              }
            : null,
        __typename: "Message",
        replies: [],
        emojis: [],
      };

      const post = {
        room,
        space: spaceId,
        parentId: selected.parent?._id,
        replySiblingId: selected.sibling?._id,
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
      onReset();
    },
    [
      spaceId,
      id,
      name,
      image,
      selected.parent?._id,
      selected.sibling,
      space.name,
      space.spaceType,
      room,
      onReset,
      editMessage,
      postMessage,
    ],
  );
  return handlePost;
};

export default usePostMessage;
