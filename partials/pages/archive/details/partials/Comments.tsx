import React, { useRef, useState } from "react";
import styles from "./Comments.module.scss";
import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import { Streams } from "@atomic/organism/Streams/Streams.component";
import useDelete from "@atomic/organism/Threads/hooks/useDelete";
import usePinMessage from "@atomic/organism/Threads/hooks/usePin";
import usePostMessage from "@atomic/organism/Threads/hooks/usePost";
import useReaction from "@atomic/organism/Threads/hooks/useReaction";
import { PostSkeleton } from "@atomic/organism/Threads/Space/SpaceThread.component";
import useSpaceMessage, { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { useParams } from "next/navigation";
import usePagination from "@atomic/organism/Threads/hooks/usePagination";
import { MessageOrderType } from "@type/graphql";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";

interface CommentsProps {
  version: string;
}
const Comments = (props: CommentsProps) => {
  const { version } = props;
  const {
    space,
    archiveId = "",
    mediaId = "",
  } = useParams<
    Params & { archiveId: string; mediaId?: string; blogId?: string }
  >();

  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});

  const editorRef = useRef<EditorRef>(null);
  const prevPosition = useRef("");

  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      mediaId: version,
    }),
    [space, version],
  );

  const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
    variables,
    true,
    () => {
      if (prevPosition.current) {
        postsRef.current[prevPosition.current]?.scrollIntoView({
          behavior: "instant",
          block: "end",
        });
      }
    },
  );
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const posts = data?.listMessagesForSpace?.items || [];

  const handleReply = (post: TSelectedMessage) => {
    setSelected(post);
    editorRef.current?.setPlaceholder(
      `Reply ${post.parent?.senderInfo?.displayName}`,
    );
    editorRef.current?.focus();
  };
  const modal = useModal();
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onPinMessage = usePinMessage();
  const handlePost = usePostMessage(
    handleReset,
    {
      selected,
      mediaId: variables.mediaId || "",
      blogId: variables.blogId || "",
      archiveId: (archiveId as string) || "",
    },
    variables,
  );

  const mediaName = "Product Guide.pdf";
  return (
    <div className={styles.messagePanelContainer}>
      <div className={styles.messagePanelContainer__messagesContainer}>
        {loading && data?.listMessagesForSpace.prevToken && <PostSkeleton />}
        <div id="bottom" ref={bottomRef} />
        <Streams
          isComment
          streams={posts}
          selected={selected}
          streamsElements={postsRef.current}
          onModal={modal.onShow}
          onReplies={handleReply}
          onViewReply={() => {}} //
          // onSubscribe={onSubscribe}//
          onDelete={onDeleteMessage}
          onReact={onReactMessage}
          onPinMessage={onPinMessage}
          onShowOptions={(message) => {
            setSelected({ parent: message, sibling: null });
            //  setShowDrawer(true);
          }}
          onEdit={(message) => {
            editorRef.current?.edit(message);
            setSelected({ parent: message, sibling: null });
          }}
        />
        <div id="top" ref={topRef} />
        {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
      </div>
      <div className={styles.messagePanelContainer__editor}>
        <MessageForm
          id="Blog"
          key={"Blog"}
          ref={editorRef}
          placeholder={`Comment on ${mediaName}`}
          onClick={handlePost}
        />
      </div>
    </div>
  );
};

export default Comments;
