import React, { Fragment, useEffect, useRef, useState } from "react";
import { Drawer } from "vaul";

import Posts from "../partials/Streams.component";
import ThreadHeader from "../partials/Header.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";

import { useSpace } from "context/Space.context";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { useParams, useSearchParams } from "next/navigation";
import { useApolloClient, useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { MessageOrderType } from "@type/graphql";

import usePost from "../hooks/usePost";
import useDelete from "../hooks/useDelete";
import useReaction from "../hooks/useReaction";
import useReplies from "../hooks/useReplies";
import useCopyMessage from "../hooks/useCopyMessage";

import styles from "./SpaceThread.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import usePagination from "../hooks/usePagination";
import useSubscribe from "../hooks/useSubscribe";
import usePinMessage from "../hooks/usePin";
import useModal from "../hooks/useModal";
import OptionDrawer from "../partials/Options.component";
import { useRoom } from "context/Room.context";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { MessageParams } from "../types";
import imagePaths from "configs/images";
import MediaModal from "@atomic/molecules/Modal/Media/MediaModal.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

const SpaceThread = () => {
  const { receiver = "" } = useParams<MessageParams>();

  const searchParams = useSearchParams();
  const room = searchParams.get(SearchParams.ROOM) ?? "";
  const memberId = searchParams.get(SearchParams.MEMBER_ID) ?? "";
  const memberName = searchParams.get(SearchParams.MEMBER_NAME) ?? "";
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER) ?? "";

  const { hubCover } = useTenant();
  const { id, space, isHome } = useSpace();
  const { isRoom } = useRoom();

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

  const variables = {
    order: MessageOrderType.Ascending,
    nextToken: "",
    prevToken: "",
    space: id,
    room,
    user: memberId,
    messageId: messagePointer,
    receiver,
  };
  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables,
      notifyOnNetworkStatusChange: true,
      onCompleted() {
        if (initialFetch.current) {
          // console.log(postsRef, postsRef.current[messagePointer]);
          // window.scrollTo(postsRef.current[messagePointer].scrollHeight, 0);
          postsRef.current[messagePointer].style.backgroundColor = "#fff8f6";
          postsRef.current[messagePointer]?.scrollIntoView({
            behavior: "auto",
            block: "center",
          });
          initialFetch.current = false;
        }
        // else {
        //   if (prevPosition.current) {
        //     postsRef.current[prevPosition.current]?.scrollIntoView({
        //       behavior: "instant",
        //       block: "end",
        //     });
        //   }
        // }
      },
    },
  );

  const [hero, setHero] = useState(true);
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  const [showDrawer, setShowDrawer] = useState(false);
  const onSubscribe = useSubscribe(subscribeToMore);
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const handleReply = (post: TSelectedMessage) => {
    setSelected(post);
    editorRef.current?.setPlaceholder(
      `Reply ${post.parent?.senderProfile?.displayName}`,
    );
    editorRef.current?.focus();
  };

  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  const posts = data?.listMessagesForSpace?.items ?? [];
  const onCopyMessage = useCopyMessage(editorRef);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onViewReplies = useReplies();
  const onPinMessage = usePinMessage();
  const onPostMessage = usePost(
    handleReset,
    {
      selected,
      receiver,
      memberId,
      messagePointer,
    },
    variables,
  );

  const modal = useModal();
  const onHideDrawer = () => {
    setShowDrawer(false);
    setSelected(DEFAULT_SELECTED);
  };

  useEffect(() => {
    onSubscribe();
  }, [onSubscribe]);

  return (
    <Drawer.Root
      open={showDrawer}
      onClose={onHideDrawer}
      onRelease={onHideDrawer}
    >
      <MediaModal {...modal} />
      <div className={styles.feed}>
        <ThreadHeader
          isRoom={isRoom}
          title={memberName ?? isHome ? "Space Hub" : space.name}
        />
        {!isRoom &&
          !receiver &&
          hero &&
          (space.banner || (isHome && hubCover)) && (
            <img
              src={isHome ? hubCover : space.banner ?? ""}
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
          {/* {loading && <MessageSkeleton />} */}
          {posts.map((post) => (
            <Posts
              {...post}
              key={post._id}
              selected={selected}
              posts={postsRef.current}
              onModal={modal.onShow}
              onReply={handleReply}
              onViewReply={onViewReplies}
              onSubscribe={onSubscribe}
              onDelete={onDeleteMessage}
              onCopyText={onCopyMessage}
              onReact={onReactMessage}
              onPin={onPinMessage}
              onEdit={(message) => editorRef.current?.edit(message)}
              onShowOptions={(message) => {
                setSelected({ parent: message, sibling: null });
                setShowDrawer(true);
              }}
            />
          ))}
          <div id="top" ref={topRef} />
          {/* {loading && <MessageSkeleton />} */}
        </div>
        {!isHome && (
          <div className={styles.feed__editor}>
            <MessageForm ref={editorRef} onClick={onPostMessage} />
          </div>
        )}
      </div>
      <OptionDrawer
        selected={selected}
        onHide={onHideDrawer}
        onCopyText={onCopyMessage}
        onDelete={onDeleteMessage}
        onPinMessage={onPinMessage}
        onReply={handleReply}
        onReact={onReactMessage}
        onEdit={(message) => editorRef.current?.edit(message)}
      />
    </Drawer.Root>
  );
};

export default SpaceThread;

const MessageSkeleton = () => {
  return [...new Array(5)].map((_, index) => (
    <div key={index} className={styles.postSkeleton}>
      <div className={styles.postSkeleton__image}>
        <Skeleton circle width={40} height={40} />
      </div>
      <div className={styles.postSkeleton__content}>
        <Skeleton line={1} width={"40%"} />
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"60%"} />
      </div>
    </div>
  ));
};

/**
 * Upore Scroll korte thakle -> NextToken
 * Niche Scroll korte thakle -> PrevToken
 */
