import { MessageFragment } from "@type/graphql";
import { useEffect } from "react";
import Post, {
  PostProps,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";

import styles from "./Streams.module.scss";

export interface StreamsProps extends PostProps {
  /** Selected message */
  selected?: TSelectedMessage;
  /** List of messages */
  streams: MessageFragment[];
  /** HTML List for all the rendered posts */
  streamsElements?: { [key: string]: HTMLDivElement };
  /** Handler for subscribing to a stream */
  onSubscribe?: () => void;
  /** Handler for replying to a post */
  onReplies: (id: TSelectedMessage) => void;
  /** Handler for viewing all the replies */
  onViewReply?: (id: string) => void;
}

export const Streams = (props: StreamsProps) => {
  const {
    streams,
    streamsElements = {},
    onSubscribe,
    selected,
    onReplies,
    onViewReply,
    ...methods
  } = props;

  useEffect(() => {
    if (onSubscribe) onSubscribe();
  });

  return streams.map((stream) => {
    const { _id, replies, totalReplies } = stream;
    return (
      <div
        key={_id}
        ref={(element) => (streamsElements[_id!] = element!)}
        style={{
          background:
            selected?.sibling === null && stream._id === selected?.parent?._id
              ? "#fff8f6"
              : "var(--background-light)",
        }}
      >
        <Post
          {...stream}
          {...methods}
          onReply={() => onReplies({ parent: stream, sibling: null })}
        />
        {/* To view all reply */}
        {totalReplies! > 0 && (
          <button
            className={styles.replies__all}
            onClick={() => {
              if (replies && replies?.length < totalReplies!)
                onViewReply!(_id!);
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
                  reply._id === selected?.sibling?._id ? "#fff8f6" : "none",
              }}
            >
              <Post
                key={reply._id}
                isReply
                {...reply}
                {...methods}
                onReply={() => onReplies({ parent: stream, sibling: reply })}
              />
            </div>
          ))}
      </div>
    );
  });
};
