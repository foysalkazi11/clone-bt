import Post, { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import styles from "./Streams.module.scss";
import { EmojiClickData } from "emoji-picker-react";
import { ContentFragment } from "@type/graphql";

export interface PostProps extends Message {
  /** Selected message */
  selected?: TSelectedMessage;
  /** HTML List for all the rendered posts */
  posts?: { [key: string]: HTMLDivElement };
  /** Handler for opening file or image in modal */
  onModal: (context: ContentFragment) => void;
  onReply: (id: TSelectedMessage) => void;
  onViewReply?: (id: string) => void;
  onSubscribe?: () => void;
  onEdit: (message: Message) => void;
  onDelete: (id: string, space: string) => void;
  onCopyText: (content: string) => void;
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
  onPin: (message: Message) => void;
  /** Handler for displaying menu on mobile version */
  onShowOptions: (message: Message) => void;
  isHideReply?: boolean;
}

const Posts = (props: PostProps) => {
  const {
    selected,
    posts = {},
    onModal,
    onReply,
    onViewReply,
    onEdit,
    onDelete,
    onCopyText,
    onReact,
    onPin,
    onShowOptions,
    isHideReply = false,
    ...post
  } = props;

  const { _id, replies, totalReplies } = post;
  return (
    <div
      ref={(element) => (posts[_id!] = element!)}
      style={{
        background:
          selected?.sibling === null && post._id === selected?.parent?._id
            ? "#fff8f6"
            : "var(--background-light)",
      }}
    >
      <Post
        {...post}
        onModal={onModal}
        onReply={() => onReply({ parent: post, sibling: null })}
        onShowOptions={onShowOptions}
        onPinMessage={(message) => onPin(message)}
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
                reply._id === selected?.sibling?._id ? "#fff8f6" : "none",
            }}
          >
            <Post
              {...reply}
              key={reply._id}
              isReply
              parentMessage={post}
              onModal={onModal}
              onReply={() => onReply({ parent: post, sibling: reply })}
              onShowOptions={onShowOptions}
              onPinMessage={(message) => onPin(message)}
              onEdit={onEdit}
              onDelete={onDelete}
              onReact={onReact}
            />
          </div>
        ))}
    </div>
  );
};

export default Posts;

/**
 * Have a message state
 * Have a siblingMessage state
 * Have a file state
 * Implement recurstion for rendering post
 */
