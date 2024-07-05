import React, { Fragment, useRef, useState } from "react";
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
import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { MessageOrderType } from "@type/graphql";

import usePost from "../hooks/usePost";
import useDelete from "../hooks/useDelete";
import useReaction from "../hooks/useReaction";
import useReplies from "../hooks/useReplies";
import useCopyMessage from "../hooks/useCopyMessage";

import styles from "./SpaceThread.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import usePagination from "../hooks/usePagination";
import useSubscribe from "../hooks/useSubscribe";
import usePinMessage from "../hooks/usePin";
import useModal from "../hooks/useModal";
import OptionDrawer from "../partials/Options.component";
import { useRoom } from "context/Room.context";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { MessageParams } from "../types";
import imagePaths from "configs/images";

const SpaceThread = () => {
  const { receiver } = useParams<MessageParams>();

  const searchParams = useSearchParams();
  const room = searchParams.get(SearchParams.ROOM) ?? "";
  const memberId = searchParams.get(SearchParams.MEMBER_ID) ?? "";
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER) ?? "";

  // console.log({ messagePointer });

  const { id: tenantId, banner } = useTenant();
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

  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables: {
        order: MessageOrderType.Ascending,
        nextToken: "",
        prevToken: "",
        space: id,
        room,
        user: memberId,
        messageId: messagePointer,
        receiver,
      },
      notifyOnNetworkStatusChange: true,
      onCompleted() {
        if (initialFetch.current) {
          console.log(postsRef, postsRef.current[messagePointer]);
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
  const onPostMessage = usePost(selected, handleReset);
  const onCopyMessage = useCopyMessage(editorRef);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onViewReplies = useReplies();
  const onPinMessage = usePinMessage();

  const { content, show, onShow, onHide } = useModal();

  const onHideDrawer = () => {
    setShowDrawer(false);
    setSelected(DEFAULT_SELECTED);
  };

  // console.log(space.spaceImage?.url);
  return (
    <Drawer.Root
      open={showDrawer}
      onClose={onHideDrawer}
      onRelease={onHideDrawer}
    >
      <Modal className={styles.modal} show={show} hideModal={onHide}>
        {content.image ? (
          <img src={content.image} alt="" className={styles.modal__image} />
        ) : (
          <Docviewer file={content.file} onHide={onHide} />
        )}
      </Modal>
      <div className={styles.feed}>
        <ThreadHeader
          isRoom={isRoom}
          title={isHome ? "Space Hub" : space.name}
        />
        {/* {!isRoom && hero && (
          <img
            src={isHome ? banner : imagePaths.spaces.banner(tenantId, id, true)}
            alt="Hero Image"
            className={styles.feed__hero}
          />
        )} */}
        <div
          ref={wrapperRef}
          className={styles.feed__content}
          onScroll={() => setHero(false)}
        >
          <div id="bottom" ref={bottomRef} />
          {posts.map((post) => (
            <Posts
              {...post}
              key={post._id}
              selected={selected}
              posts={postsRef.current}
              onModal={onShow}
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
