import React, { Fragment, useCallback, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation, useQuery } from "@apollo/client";

import MessageForm, { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import {
  GET_REPLIES,
  GET_SPACE_MESSAGES,
  CREATE_POST,
  SUBCRIBE_SPACE_MESSAGE,
  DELETE_POST,
  EDIT_POST,
} from "@graphql/thread.graphql";

import styles from "./SpaceThread.module.scss";
import { useParams, useSearchParams } from "next/navigation";
import getTimestamp from "utils/date/getTimestamp";
import { useUser } from "context/Auth.context";
import { DEFAULT_THREAD_REPLY, TThreadReply } from "@atomic/molecules/Post/Post.component";
import { addMessageToThread } from "@graphql/cache/_thread";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import useReactionOnMessage from "../services/reaction.service";

const SpaceThread = () => {
  const { banner } = useTenant();
  const { space, isHome } = useSpace();
  const { id, name, image } = useUser();

  const params = useParams<{ space: string }>();
  const searchParams = useSearchParams();
  const spaceId = params.space;
  const user = searchParams.get("user") ?? "";

  const editorRef = useRef<EditorRef>(null);
  const [reply, setReply] = useState<TThreadReply>(DEFAULT_THREAD_REPLY);

  const [hero, setHero] = useState(true);

  const { cache } = useApolloClient();
  const [getReplies] = useLazyQuery(GET_REPLIES);
  const {
    data,
    fetchMore,
    subscribeToMore,
    loading: spaceMessageLoading,
  } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
  });

  const [postMessage] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      addMessageToThread(cache, data?.createMessage);
    },
  });
  const [editMessage] = useMutation(EDIT_POST);
  const [deleteMessage] = useMutation(DELETE_POST, {
    update(cache, { data }) {
      cache.evict({ id: `Message:${data?.deleteAMessage}` });
    },
  });
  const onReactMessage = useReactionOnMessage();

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data?.listMessagesForSpace?.nextToken, fetchMore]);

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
      setReply(DEFAULT_THREAD_REPLY);
      editorRef.current?.setPlaceholder(`Write message...`);
      editorRef.current?.reset();
    },
    [editMessage, id, image, name, postMessage, reply.parent?._id, reply.sibling, space.name, space.spaceType, spaceId],
  );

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

  const handleReply = (replyInfo: TThreadReply) => {
    setReply(replyInfo);
    editorRef.current?.setPlaceholder(`Reply ${replyInfo.parent?.senderProfile?.displayName}`);
    editorRef.current?.focus();
  };

  const handleAllReply = (parentId: string) => {
    getReplies({
      variables: {
        input: {
          parentId,
          space: spaceId,
          limit: 100,
          nextToken: "",
        },
      },
    }).then(({ data }) => {
      cache.modify({
        id: `Message:${parentId}`,
        fields: {
          replies(latestReplies = [], { toReference }) {
            if (!data || !data?.listReplyMessages) return latestReplies;

            const prevReplies = data.listReplyMessages.map((message) => toReference(message));
            return [...prevReplies, ...latestReplies];
          },
        },
      });
    });
  };

  const handleEdit = (message: Message) => {
    editorRef.current?.edit(message);
  };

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

  const handleCopyText = (content: string) => {
    const text = editorRef.current?.getText(content)!;
    navigator.clipboard.writeText(text);
  };

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={isHome ? "Space Hub" : space.name} />
        {hero && ((isHome && banner) || space.spaceImage) && (
          <img src={isHome ? banner : space.spaceImage?.url!} alt="Hero Image" className={styles.feed__hero} />
        )}
        <div className={styles.feed__content} onScroll={() => setHero(false)}>
          <Posts
            posts={data?.listMessagesForSpace?.items ?? []}
            replyState={reply}
            onReply={handleReply}
            onViewReply={handleAllReply}
            onFetchMore={handleFetch}
            onSubscribe={handleSubscription}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onCopyText={handleCopyText}
            onReact={onReactMessage}
            loading={spaceMessageLoading}
          />
        </div>
        {!isHome && (
          <div className={styles.feed__editor}>
            <MessageForm ref={editorRef} onClick={handlePost} />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default SpaceThread;
