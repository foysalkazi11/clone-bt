import Modal from "@atomic/molecules/Modal/Modal.component";
import Post, { TThreadReply } from "@atomic/molecules/Post/Post.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useState, useRef, useEffect, Fragment, MutableRefObject } from "react";
import styles from "./Posts.module.scss";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import { TFile } from "@atomic/molecules/Post/partials/File";
import { EmojiClickData } from "emoji-picker-react";
import usePinMessage from "../services/pin.service";
import createNumArray from "utils/arrar/createNumArray";
import OptionDrawer from "@atomic/molecules/OptionDrawer/OptionDrawer.component";
import { Drawer } from "vaul";

const numberArr = createNumArray(20);
interface PostsProps {
  postsRef?: MutableRefObject<{ [key: string]: HTMLDivElement }>;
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
  loading?: boolean;
}

const Posts = (props: PostsProps) => {
  const {
    postsRef = { current: {} },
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
    loading = false,
  } = props;

  const [message, setMessage] = useState<Message | null>(null);

  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const [showFile, setShowFile] = useState(false);
  const [file, setFile] = useState<TFile | null>(null);
  const [emojiKeyboard, setEmojiKeyboard] = useState(false);

  const pinMessage = usePinMessage();
  // const observer = useIntersectionObserver(onFetchMore);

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

  // const postElements = (element: HTMLDivElement, id: string) => {
  //   postsRef[id] = element;
  // };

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
      {posts?.map((post, index) => {
        const { _id, replies, totalReplies } = post;
        return (
          <div
            ref={(element) => (postsRef.current[_id!] = element!)}
            key={post._id}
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
              // postRef={index === posts.length - 1 ? observer! : null}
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
                    onReply={() => onReply!({ parent: post, sibling: reply })}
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
      {/* <OptionDrawer
          message={message}
          onHide={() => setMessage(null)}
          onPinMessage={pinMessage}
          onReply={() => onReply!({ parent: message, sibling: null })}
          onEdit={onEdit}
          onDelete={onDelete}
          onCopyText={onCopyText}
          onOpenEmojiKeyboard={() => setEmojiKeyboard(!emojiKeyboard)}
        /> */}
      {/* <EmojiDrawer show={emojiKeyboard} onHide={() => setEmojiKeyboard(false)} onReact={onReact} id={message?._id!} /> */}
    </Fragment>
  );
};

const PostsSkeleton = () => {
  return numberArr.map((num) => <Post.Skeleton key={num} />);
};

export default Posts;
