import React, { Fragment, useEffect, useRef, useState } from "react";

import Posts from "../partials/Thread.component";
import ThreadHeader from "../partials/ThreadHeader.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";

import { useSpace } from "hooks/useSpace";
import {
  DEFAULT_THREAD_REPLY,
  TThreadReply,
} from "@atomic/molecules/Post/Post.component";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { useSearchParams } from "next/navigation";
import { useApolloClient, useQuery } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import {
  GET_SPACE_MESSAGES,
  SUBCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { MessageOrderType } from "@type/graphql";

import usePost from "../hooks/usePost";
import useDelete from "../hooks/useDelete";
import useReaction from "../hooks/useReaction";
import useReplies from "../hooks/useReplies";
import useCopyMessage from "../hooks/useCopyMessage";

import styles from "./SpaceThread.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import image from "next/image";
import usePagination from "../hooks/usePagination";
import useSubscribe from "../hooks/useSubscribe";
import useListener from "../hooks/useSubscribe";

const FIRST_MESSAGE = "SPACE^^1717069433807^^00000020f3402ac4a3448e8f";
const MIDDLE_MESSAGE = "SPACE^^1717070517114^^000000207abfa7093064c89e";
const LAST_MESSAGE = "SPACE^^1717070821168^^000000207abfa7093064c944";

const LIMIT = 20;
const SpaceThread = () => {
  const { banner } = useTenant();
  const { id, space, isHome } = useSpace();

  const searchParams = useSearchParams();
  const user = searchParams.get("user") ?? "";

  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);
  // Container for the message list
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  // Storing all the currently rendered messages
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});

  // To check if the first fetch is done
  const initialFetch = useRef(true);
  // Id of the last message of previously fetched list
  const prevPosition = useRef("");
  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables: {
        nextToken: "",
        prevToken: "",
        space: id,
        user,
        order: MessageOrderType.Ascending,
      },
      notifyOnNetworkStatusChange: true,
      onCompleted() {
        if (initialFetch.current) {
          postsRef.current[LAST_MESSAGE]?.scrollIntoView({
            behavior: "instant",
            block: "nearest",
          });
          initialFetch.current = false;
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

  const onSubscribe = useSubscribe(subscribeToMore);
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const [reply, setReply] = useState<TThreadReply>(DEFAULT_THREAD_REPLY);
  const [hero, setHero] = useState(true);

  const onPostMessage = usePost(reply);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onViewReplies = useReplies();
  const onCopyMessage = useCopyMessage(editorRef);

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

  const posts = data?.listMessagesForSpace?.items ?? [];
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
          ref={wrapperRef}
          className={styles.feed__content}
          onScroll={() => setHero(false)}
        >
          <div id="bottom" ref={bottomRef} />
          {posts.map((post) => (
            <Posts
              key={post._id}
              postsRef={postsRef}
              posts={data?.listMessagesForSpace?.items ?? []}
              replyState={reply}
              onReply={handleReply}
              onViewReply={onViewReplies}
              onSubscribe={onSubscribe}
              onEdit={handleEdit}
              onDelete={onDeleteMessage}
              onCopyText={onCopyMessage}
              onReact={onReactMessage}
              loading={false}
              {...post}
            />
          ))}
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
