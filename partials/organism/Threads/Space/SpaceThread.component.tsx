import React, { Fragment, useCallback, useEffect, useRef, useState } from "react";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import styles from "./SpaceThread.module.scss";
import { DEFAULT_THREAD_REPLY, TThreadReply } from "@atomic/molecules/Post/Post.component";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import useReactionOnMessage from "../services/reaction.service";
import usePostMessage, { useDeleteMessage, useThread } from "../services/thread.service";
import useReplies from "../hooks/useReplies";
import useCopyMessage from "../hooks/useCopyMessage";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useSearchParams } from "next/navigation";
import { useApolloClient, useQuery } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import { GET_SPACE_MESSAGES, SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";

const SpaceThread = () => {
  // const [threads, onSubscribe, onFetch] = useThread();
  const { id: spaceId } = useSpace();
  const { id } = useUser();
  const { cache } = useApolloClient();

  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const scrollRef = useRef<{ index: number; align: "start" | "end" } | null>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const user = searchParams.get("user") ?? "";

  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      scrollRef.current = {
        index: data.listMessagesForSpace.items.length - 1,
        align: "end",
      };
    },
  });

  const onFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data?.listMessagesForSpace?.nextToken, fetchMore]);

  const onSubscribe = () => {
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

  const { banner } = useTenant();
  const { space, isHome } = useSpace();

  const editorRef = useRef<EditorRef>(null);
  const [reply, setReply] = useState<TThreadReply>(DEFAULT_THREAD_REPLY);

  const [hero, setHero] = useState(true);

  const onPostMessage = usePostMessage(reply);
  const onDeleteMessage = useDeleteMessage();
  const onReactMessage = useReactionOnMessage();
  const onViewReplies = useReplies();
  const onCopyMessage = useCopyMessage(editorRef);

  const handleReply = (replyInfo: TThreadReply) => {
    setReply(replyInfo);
    editorRef.current?.focus();
  };

  const handleEdit = (message: Message) => {
    editorRef.current?.edit(message);
  };

  const posts = data?.listMessagesForSpace?.items ?? [];

  console.log(posts);

  const virtualizer = useVirtualizer({
    count: posts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 45,
    overscan: 5,
  });
  const items = virtualizer.getVirtualItems();

  useEffect(() => {
    if (posts.length && scrollRef.current) {
      const { index, align } = scrollRef.current;
      virtualizer.scrollToIndex(index, { align });
    }
  }, [posts.length, virtualizer]);

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={isHome ? "Space Hub" : space.name} />
        {hero && ((isHome && banner) || space.spaceImage) && (
          <img src={isHome ? banner : space.spaceImage?.url!} alt="Hero Image" className={styles.feed__hero} />
        )}
        <div
          ref={parentRef}
          // className={styles.feed__content}
          style={{
            height: "100%",
            width: "100%",
            overflowY: "auto",
            contain: "strict",
          }}
          onScroll={() => setHero(false)}
        >
          <div
            style={{
              height: virtualizer.getTotalSize(),
              width: "100%",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${items[0]?.start ?? 0}px)`,
              }}
            >
              <div id="bottom" ref={bottomRef} />
              <Posts
                virtualizer={virtualizer}
                items={items}
                posts={posts}
                replyState={reply}
                onReply={handleReply}
                onViewReply={onViewReplies}
                onFetchMore={onFetch}
                onSubscribe={onSubscribe}
                onEdit={handleEdit}
                onDelete={onDeleteMessage}
                onCopyText={onCopyMessage}
                onReact={onReactMessage}
              />
              <div id="top" ref={topRef} />
            </div>
          </div>
        </div>
        {!isHome && (
          <div className={styles.feed__editor}>
            <MessageForm ref={editorRef} onClick={onPostMessage} />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default SpaceThread;
