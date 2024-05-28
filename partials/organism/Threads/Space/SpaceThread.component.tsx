import React, { Fragment, useRef, useState } from "react";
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

const SpaceThread = () => {
  const [threads, onSubscribe, onFetch] = useThread();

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

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={isHome ? "Space Hub" : space.name} />
        {hero && ((isHome && banner) || space.spaceImage) && (
          <img src={isHome ? banner : space.spaceImage?.url!} alt="Hero Image" className={styles.feed__hero} />
        )}
        {/* <div className={styles.feed__content} onScroll={() => setHero(false)}> */}
        <Posts
          posts={threads?.items ?? []}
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
        {/* </div> */}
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
