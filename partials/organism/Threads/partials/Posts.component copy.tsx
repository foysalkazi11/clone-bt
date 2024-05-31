import Modal from "@atomic/molecules/Modal/Modal.component";
import Post, { TThreadReply } from "@atomic/molecules/Post/Post.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useState, useRef, useEffect, Fragment } from "react";
import styles from "./Posts.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import { TFile } from "@atomic/molecules/Post/partials/File";
import OptionDrawer from "@atomic/molecules/OptionDrawer/OptionDrawer.component";
import { EmojiClickData } from "emoji-picker-react";
import EmojiDrawer from "@atomic/molecules/OptionDrawer/EmojiDrawer.component";
import { useVirtualizer, useWindowVirtualizer } from "@tanstack/react-virtual";

import { Drawer } from "vaul";

import usePinMessage from "../hooks/usePin";
interface PostsProps {
  posts: Array<Message>;
  replyState?: TThreadReply;
  onReply?: (id: TThreadReply) => void;
  onViewReply?: (id: string) => void;
  onFetchMore: () => void;
  onSubscribe: () => void;
  onEdit: (message: Message) => void;
  onDelete: (id: string) => void;
  onCopyText: (content: string) => void;
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
}

const Posts = (props: PostsProps) => {
  const {
    posts,
    replyState,
    onFetchMore,
    onSubscribe,
    onReply,
    onViewReply,
    onEdit,
    onDelete,
    onCopyText,
    onReact,
  } = props;

  const [message, setMessage] = useState<Message | null>(null);

  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const [showFile, setShowFile] = useState(false);
  const [file, setFile] = useState<TFile | null>(null);
  const [emojiKeyboard, setEmojiKeyboard] = useState(false);

  const pinMessage = usePinMessage();
  const observer = useIntersectionObserver(onFetchMore);

  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: posts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 45,
  });
  const items = virtualizer.getVirtualItems();

  const ref = useRef(false);
  useEffect(() => {
    // We set setTimeout becuase of apollo error
    setTimeout(() => {
      try {
        if (!ref.current) {
          onSubscribe();
          ref.current = true;
        }
      } catch (error) {
        console.log(error);
      }
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onShowImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  const onShowFile = (file: TFile) => {
    setFile(file);
    setShowFile(true);
  };

  return (
    <Fragment>
      <Modal show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" className={styles.modal__image} />
      </Modal>
      <Modal
        className={styles.modal}
        show={showFile}
        hideModal={() => setShowFile(false)}
      >
        <Docviewer file={file} onHide={() => setShowFile(false)} />
      </Modal>
      <div
        ref={parentRef}
        // className={styles.content}
        style={{
          height: "100%",
          width: "100%",
          overflowY: "auto",
          contain: "strict",
        }}
      >
        <div
          style={{
            height: virtualizer.getTotalSize(),
            width: "100%",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              transform: `translateY(${items[0]?.start ?? 0}px)`,
            }}
          >
            {items?.map((virtualRow, index) => {
              const post = posts[virtualRow.index];
              const { _id, replies, totalReplies } = post;
              return (
                <div
                  ref={virtualizer.measureElement}
                  key={virtualRow.key}
                  data-index={virtualRow.index}
                  style={{
                    background:
                      replyState?.sibling === null &&
                      post._id === replyState?.parent?._id
                        ? "#fff8f6"
                        : "none",
                  }}
                >
                  <Post
                    {...post}
                    postRef={index === posts.length - 1 ? observer! : null}
                    onShowImage={onShowImage}
                    onShowFile={onShowFile}
                    onReply={() => onReply!({ parent: post, sibling: null })}
                    onShowOptions={(message) => setMessage(message)}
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
                            reply._id === replyState?.sibling?._id
                              ? "#fff8f6"
                              : "none",
                        }}
                      >
                        <Post
                          {...reply}
                          key={reply._id}
                          isReply
                          parentMessage={post}
                          onShowImage={onShowImage}
                          onShowFile={onShowFile}
                          onReply={() =>
                            onReply!({ parent: post, sibling: reply })
                          }
                          onShowOptions={(message) => setMessage(message)}
                          onPinMessage={(message) => pinMessage(message)}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onReact={onReact}
                        />
                      </div>
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Posts;
