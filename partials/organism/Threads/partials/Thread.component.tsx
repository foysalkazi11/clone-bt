import Modal from "@atomic/molecules/Modal/Modal.component";
import Post, { TThreadReply } from "@atomic/molecules/Post/Post.component";
import { useState, useRef, useEffect, Fragment, MutableRefObject } from "react";
import styles from "./Posts.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import { TFile } from "@atomic/molecules/Post/partials/File";
import { EmojiClickData } from "emoji-picker-react";
import usePinMessage from "../hooks/usePin";
import createNumArray from "utils/arrar/createNumArray";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";

const numberArr = createNumArray(20);

interface PostsProps extends Message {
  postsRef?: MutableRefObject<{ [key: string]: HTMLDivElement }>;
  posts: Array<Message>;
  replyState?: TThreadReply;
  onReply?: (id: TThreadReply) => void;
  onViewReply?: (id: string) => void;
  onSubscribe: () => void;
  onEdit: (message: Message) => void;
  onDelete: (id: string) => void;
  onCopyText: (content: string) => void;
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
  loading?: boolean;
}

const Posts = (props: PostsProps) => {
  const {
    postsRef = { current: {} },
    posts,
    replyState,
    onSubscribe,
    onReply,
    onViewReply,
    onEdit,
    onDelete,
    onCopyText,
    onReact,
    loading = false,
    ...post
  } = props;

  const pinMessage = usePinMessage();

  const { _id, replies, totalReplies } = post;
  return (
    <div
      ref={(element) => (postsRef.current[_id!] = element!)}
      style={{
        background:
          replyState?.sibling === null && post._id === replyState?.parent?._id
            ? "#fff8f6"
            : "none",
      }}
    >
      <Post
        {...post}
        onShowImage={() => {}}
        onShowFile={() => {}}
        onReply={() => onReply!({ parent: post, sibling: null })}
        onShowOptions={() => {}}
        onPinMessage={(message) => pinMessage(message)}
        onEdit={onEdit}
        onDelete={onDelete}
        onReact={onReact}
      />
      {/* To view all reply */}
      {totalReplies! > 0 && (
        <button
          className={styles.replies__all}
          onClick={() => {
            if (replies && replies?.length < totalReplies!) onViewReply!(_id!);
          }}
        >
          <span>{totalReplies}</span>
        </button>
      )}
      {/* To render replies */}
      {replies &&
        replies.length > 0 &&
        replies.map((reply) => (
          <div
            key={reply._id}
            style={{
              background:
                reply._id === replyState?.sibling?._id ? "#fff8f6" : "none",
            }}
          >
            <Post
              {...reply}
              key={reply._id}
              isReply
              parentMessage={post}
              onShowImage={() => {}}
              onShowFile={() => {}}
              onReply={() => onReply!({ parent: post, sibling: reply })}
              onShowOptions={() => {}}
              onPinMessage={(message) => pinMessage(message)}
              onEdit={onEdit}
              onDelete={onDelete}
              onReact={onReact}
            />
          </div>
        ))}
    </div>
  );
};

const PostsSkeleton = () => {
  return numberArr.map((num) => <Post.Skeleton key={num} />);
};

export default Posts;
