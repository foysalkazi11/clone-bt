import React, {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import styles from "./SpaceThread.module.scss";
import {
  DEFAULT_THREAD_REPLY,
  TThreadReply,
} from "@atomic/molecules/Post/Post.component";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import useReactionOnMessage from "../services/reaction.service";
import usePostMessage, {
  useDeleteMessage,
  useThread,
} from "../services/thread.service";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useSearchParams } from "next/navigation";
import { useApolloClient, useLazyQuery, useQuery } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import {
  GET_REPLIES,
  GET_SPACE_MESSAGES,
  SUBCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { MessageOrderType } from "@type/graphql";
import useCopyMessage from "../hooks/useCopyMessage";
import useReplies from "../hooks/useReplies";

const FIRST_MESSAGE = "SPACE^^1717069433807^^00000020f3402ac4a3448e8f";
const MIDDLE_MESSAGE = "SPACE^^1717070517114^^000000207abfa7093064c89e";
const LAST_MESSAGE = "SPACE^^1717070821168^^000000207abfa7093064c944";

const LIMIT = 20;
const SpaceThread = () => {
  const { id: spaceId } = useSpace();
  const { id } = useUser();

  const firstFetch = useRef(true);
  const prevPosition = useRef("");
  const parentRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});

  const searchParams = useSearchParams();
  const user = searchParams.get("user") ?? "";

  const { cache } = useApolloClient();
  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables: {
        nextToken: "",
        prevToken: "",
        space: spaceId,
        user,
        order: MessageOrderType.Ascending,
        messageId: LAST_MESSAGE,
      },
      notifyOnNetworkStatusChange: true,
      onCompleted(data) {
        if (firstFetch.current) {
          postsRef.current[LAST_MESSAGE]?.scrollIntoView({
            behavior: "instant",
            block: "nearest",
          });
          firstFetch.current = false;
        } else {
          if (prevPosition.current) {
            postsRef.current[prevPosition.current]?.scrollIntoView({
              behavior: "instant",
              block: "end",
            });
          }
        }
      },
    },
  );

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

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const { id } = entry.target;
          const { items, nextToken, prevToken } = data?.listMessagesForSpace!;
          if (id === "top" && nextToken !== "" && !loading) {
            prevPosition.current = "";
            fetchMore({
              variables: {
                messageId: "",
                nextToken: nextToken,
              },
            });
          } else if (id === "bottom" && prevToken !== "" && !loading) {
            prevPosition.current = items[0]._id!;
            fetchMore({
              variables: {
                messageId: "",
                prevToken: prevToken,
              },
            });
          }
        }
      });
    });

    if (topRef.current) {
      observer.observe(topRef.current);
    }
    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [data?.listMessagesForSpace, fetchMore, loading]);

  useEffect(() => {
    if (!postsRef.current) return;
  }, [postsRef]);

  const handleReply = (replyInfo: TThreadReply) => {
    setReply(replyInfo);
    editorRef.current?.setPlaceholder(
      `Reply ${replyInfo.parent?.senderProfile?.displayName}`,
    );
    editorRef.current?.focus();
  };

  const handleEdit = (message: Message) => {
    editorRef.current?.edit(message);
  };

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={isHome ? "Space Hub" : space.name} />
        {hero && ((isHome && banner) || space.spaceImage) && (
          <img
            src={isHome ? banner : space.spaceImage?.url!}
            alt="Hero Image"
            className={styles.feed__hero}
          />
        )}
        <div
          ref={parentRef}
          className={styles.feed__content}
          onScroll={() => setHero(false)}
        >
          <div id="bottom" ref={bottomRef} />
          <Posts
            postsRef={postsRef}
            posts={data?.listMessagesForSpace?.items ?? []}
            replyState={reply}
            onReply={handleReply}
            onViewReply={onViewReplies}
            onFetchMore={onFetch}
            onSubscribe={onSubscribe}
            onEdit={handleEdit}
            onDelete={onDeleteMessage}
            onCopyText={onCopyMessage}
            onReact={onReactMessage}
            loading={false}
          />
          <div id="top" ref={topRef} />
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
