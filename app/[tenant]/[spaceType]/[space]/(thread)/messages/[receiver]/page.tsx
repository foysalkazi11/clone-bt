"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { Fragment, PropsWithChildren, useRef, useState } from "react";

import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import routes from "routes";
import useNavigation from "hooks/useNavigation";
import usePanelNavigation from "hooks/usePanelNavigation";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { id } from "date-fns/locale";
import { useSpace } from "context/Space.context";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import Posts from "@atomic/organism/Threads/partials/Streams.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { useRoom } from "context/Room.context";
import { useSearchParams } from "next/navigation";
import useModal from "@atomic/organism/Threads/hooks/useModal";
import useDirectMessages from "../hooks/useDirectMessage";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import usePagination from "../hooks/usePagination";
import MessageList from "@atomic/templates/messages/MessageList.template";

interface MessagePageProps {
  params: {
    receiver: string;
    space: string;
  };
}
const MessagePage = (props: MessagePageProps) => {
  const { params } = props;
  const { receiver, space } = params;

  const searchParams = useSearchParams();
  const receiverName = searchParams.get("user") ?? "Unknown";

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

  const { id } = useSpace();
  const { isRoom } = useRoom();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");

  const { data, loading, fetchMore, subscribeToMore } = useDirectMessages({
    limit: 20,
    space,
    receiverId: receiver,
  });
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const [panel, setPanel] = useState(true);
  const [selected, setSelected] = useState(DEFAULT_SELECTED);

  const onPostMessage = () => {};
  const onViewReplies = () => {};
  const onSubscribe = () => {};
  const onDeleteMessage = () => {};
  const onCopyMessage = () => {};
  const onPinMessage = () => {};
  const onReactMessage = () => {};

  const { content, show, onShow, onHide } = useModal();

  const handleReply = (post: TSelectedMessage) => {
    setSelected(post);
    editorRef.current?.setPlaceholder(
      `Reply ${post.parent?.senderProfile?.displayName}`,
    );
    editorRef.current?.focus();
  };

  const messages = data?.listMessagesForUser.items || [];
  return (
    <Fragment>
      <div
        style={{ width: panel ? "calc(50% - 10rem)" : "100%" }}
        className={styles.container}
      >
        <Modal className={styles.modal} show={show} hideModal={onHide}>
          {content.image ? (
            <img src={content.image} alt="" className={styles.modal__image} />
          ) : (
            <Docviewer file={content.file} onHide={onHide} />
          )}
        </Modal>
        <div className={styles.feed}>
          <ThreadHeader isRoom={isRoom} title={receiverName} />
          <div ref={wrapperRef} className={styles.feed__content}>
            <div id="bottom" ref={bottomRef} />
            {messages.map((post) => (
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
              />
            ))}
            <div id="top" ref={topRef} />
          </div>
          <div className={styles.feed__editor}>
            <MessageForm ref={editorRef} onClick={onPostMessage} />
          </div>
        </div>
      </div>
      <Panel
        width="40%"
        always
        direction="right"
        open={panel}
        onToggle={() => setPanel(!panel)}
      >
        <MessageList />
      </Panel>
    </Fragment>
  );
};

export default MessagePage;
