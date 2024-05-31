import { useApolloClient, useMutation, useQuery } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TThreadReply } from "@atomic/molecules/Post/Post.component";
import { addMessageToThread } from "@graphql/cache/_thread";
import {
  CREATE_POST,
  DELETE_POST,
  EDIT_POST,
  GET_SPACE_MESSAGES,
  SUBCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "hooks/useSpace";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";

export const useThread = () => {
  const { id: spaceId } = useSpace();
  const { id } = useUser();
  const { cache } = useApolloClient();

  const searchParams = useSearchParams();
  const user = searchParams.get("user") ?? "";

  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data?.listMessagesForSpace?.nextToken, fetchMore]);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // For my own message cache shouldn't update for websocket ping
        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        addMessageToThread(cache, message);
      },
    });
  };

  return [data?.listMessagesForSpace, handleFetch, handleSubscription] as const;
};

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
      const images = content.images.map((image) => ({ hash: image.hash, url: image.url, fileName: image.name }));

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
    [editMessage, id, image, name, postMessage, reply.parent?._id, reply.sibling, space.name, space.spaceType, spaceId],
  );
  return handlePost;
};

export default usePostMessage;

export const useDeleteMessage = () => {
  const { id: spaceId } = useSpace();
  const [deleteMessage] = useMutation(DELETE_POST, {
    update(cache, { data }) {
      cache.evict({ id: `Message:${data?.deleteAMessage}` });
    },
  });
  const handleDelete = (id: string) => {
    deleteMessage({
      variables: {
        input: {
          _id: id,
          space: spaceId,
          room: "",
        },
      },
      optimisticResponse: {
        deleteAMessage: id,
      },
    });
  };

  return handleDelete;
};
