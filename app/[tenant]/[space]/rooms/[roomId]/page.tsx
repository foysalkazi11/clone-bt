"use client";
import React, { Fragment, useCallback, useRef, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Editor } from "@tiptap/react";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { POST_THREAD, SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";

import styles from "./page.module.scss";
import parseMentions from "@atomic/molecules/Editor/Message/utils/parseMentions";
import Posts from "@atomic/organism/Threads/partials/Posts.component";
import ThreadHeader from "@atomic/organism/Threads/partials/ThreadHeader.component";
import { GET_ROOM_THREAD } from "@graphql/room.graphql";
import { ListMessagesForRoomQuery } from "@type/graphql";

type RoomThreadProps = { params: { space: string; roomId: string } };

const SpaceThread = (props: RoomThreadProps) => {
  const {
    params: { space: spaceId, roomId },
  } = props;
  const hasScrolled = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const [replyId, setReplyId] = useState({ parentId: "", replySiblingId: "" });

  const { data, fetchMore, subscribeToMore } = useQuery(GET_ROOM_THREAD, {
    variables: {
      input: {
        space: spaceId,
        room: roomId,
        limit: 50,
        nextToken: "",
      },
    },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (!data?.listMessagesForRoom) return;
      if (data?.listMessagesForRoom?.items!?.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const [postMessage] = useMutation(POST_THREAD, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      const cacheId = cache.identify(data.createMessage);
      if (!cacheId) return;

      if (data.createMessage.parentId === "") {
        // Updating the cache for direct posts
        cache.modify({
          fields: {
            listMessagesForRoom: (prevMessages = [], { toReference }) => ({
              ...prevMessages,
              items: [...prevMessages.items, toReference(cacheId)],
            }),
          },
        });
      } else {
        // Updating the cache for replies
        cache.modify({
          id: `${data.createMessage.__typename}:${data.createMessage.parentId}`,
          fields: {
            replies(prevReplies = [], { toReference }) {
              console.log(prevReplies);
              return [...prevReplies, toReference(cacheId)];
            },
          },
        });
      }
    },
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForRoom?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForRoom?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handlePost = useCallback(
    async (editor: Editor, images: Image[]) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      const mentions = parseMentions(post);

      editor.commands.clearContent();

      postMessage({
        variables: {
          input: {
            space: spaceId,
            content: message,
            images,
            mentions,
            room: roomId,
            ...replyId,
          },
        },
        // optimisticResponse: {
        //   createMessage: optCreateMessage({
        //     content: message,
        //     images: images,
        //     parentId: replyId,
        //   }),
        // },
      }).then(() => {
        setReplyId({ parentId: "", replySiblingId: "" });
      });
      bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    },
    [postMessage, replyId, roomId, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;
        const alreadyExist = prev.listMessagesForRoom?.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;
        const newCache: ListMessagesForRoomQuery = {
          ...prev,
          listMessagesForRoom: {
            ...prev?.listMessagesForRoom,
            items: [...prev?.listMessagesForRoom?.items!, message],
          },
        };
        // return newCache;
        return prev;
      },
    });
  };

  const handleReply = (id: { parentId: string; replySiblingId: string }) => {
    setReplyId(id);
  };

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={data?.listMessagesForRoom?.roomInfo?.name} />
        <div className={styles.feed__content}>
          <Posts
            posts={data?.listMessagesForRoom?.items ?? []}
            reply={replyId}
            onReply={handleReply}
            onFetchMore={handleFetch}
            onSubscribe={handleSubscription}
          />
          <div ref={bottom} />
        </div>
        <div className={styles.feed__editor}>
          <MessageForm onClick={handlePost} />
        </div>
      </div>
    </Fragment>
  );
};

export default SpaceThread;
