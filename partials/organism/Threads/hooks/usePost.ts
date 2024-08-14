import { ApolloCache, useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import { addCommentToMedia, addMessageToThread } from "@graphql/cache/_thread";
import { CREATE_POST, EDIT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";
import { useRoom } from "context/Room.context";
import { MessageInput } from "@type/graphql";

interface IUsePost {
  selected: TSelectedMessage;
  receiver?: string | undefined;
  memberId?: string | undefined;
  messagePointer?: string | undefined;
  mediaId?: string;
}
const usePostMessage = (
  onReset: () => void,
  data: IUsePost,
  variables: any,
) => {
  const { receiver, selected, memberId, messagePointer, mediaId = "" } = data;
  const { id, name, image } = useUser();
  const { space, id: spaceId } = useSpace();
  const { roomSlug } = useRoom();

  const [postMessage] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      // addMessageToThread(cache, data?.createMessage);
      addCommentToMedia(cache, data?.createMessage, variables);
    },
  });
  const [editMessage] = useMutation(EDIT_POST);

  const handlePost = useCallback(
    async (content: MessageContent, editId: string) => {
      if (content.files.some((file) => file.loading)) return;
      if (content.images.some((image) => image.loading)) return;

      const createdAt = getTimestamp();
      // const files = content.files.map((file) => ({
      //   type: file.type,
      //   name: file.name,
      //   url: file.url,
      //   thumbnail: file.thumbnail,
      // }));

      // const images = content.images.map((image) => ({
      //   hash: image.hash,
      //   url: image.url,
      //   fileName: image.name,
      // }));

      const optimisticPost: Message = {
        __typename: "Message",
        _id: "UNKNOWN" + createdAt,
        space: spaceId,
        content: content.content,
        senderInfo: {
          _id: id,
          displayName: name,
          image: image,
          __typename: "UserProfile",
        },
        files: [],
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
                senderInfo: selected.sibling.senderInfo,
              }
            : null,
        replies: [],
        emojis: [],
        blogs: [],
        createdAt,
        inheritance: {
          breadcrumb: "",
          link: "",
          source: "",
          __typename: "MessageInheritance",
        },
      };

      const post: MessageInput = {
        space: spaceId,
        room: roomSlug,
        parentId: selected.parent?._id,
        replySiblingId: selected.sibling?._id,
        ...content,
        files: [], //! put extra for remove error for now [important]

        // images,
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
            input: { ...post, receiverId: receiver, mediaId },
          },
          optimisticResponse: {
            createMessage: optimisticPost,
          },
          // update(cache, { data }) {
          //   if (!data || !data?.createMessage) return;
          //   mediaId
          //     ? addCommentToMedia(cache, data?.createMessage, {
          //         ...post,
          //         receiverId: receiver,
          //         mediaId,
          //       })
          //     : addMessageToThread(cache, data?.createMessage);
          // },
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
      roomSlug,
      onReset,
      editMessage,
      postMessage,
      receiver,
    ],
  );
  return handlePost;
};

export default usePostMessage;
