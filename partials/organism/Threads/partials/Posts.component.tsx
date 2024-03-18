import Modal from "@atomic/molecules/Modal/Modal.component";
import Post from "@atomic/molecules/Post/Post.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useState, useRef, useEffect, Fragment } from "react";
import styles from "./Posts.module.scss";

interface PostsProps {
  posts: Array<Message>;
  reply?: { parentId: string; replySiblingId: string };
  onReply?: (id: { parentId: string; replySiblingId: string }) => void;
  onViewReply?: (id: string) => void;
  onFetchMore: () => void;
  onSubscribe: () => void;
}

const Posts = (props: PostsProps) => {
  const { posts, reply, onFetchMore, onSubscribe, onReply, onViewReply } = props;
  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const observer = useIntersectionObserver(onFetchMore);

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

  return (
    <Fragment>
      <Modal show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" />
      </Modal>
      {posts?.map((post, index) => {
        const { _id, replies, totalReplies } = post;
        return (
          <div
            key={post._id}
            style={{ background: reply?.replySiblingId === "" && post._id === reply?.parentId ? "#fff8f6" : "none" }}
          >
            <Post
              {...post}
              postRef={index === posts.length - 1 ? observer! : null}
              onShowImage={onShowImage}
              onReply={onReply}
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
              replies.map((item) => (
                <div
                  key={item._id}
                  style={{
                    background: item._id === reply?.replySiblingId ? "#fff8f6" : "none",
                  }}
                >
                  <Post
                    {...item}
                    key={item._id}
                    isReply
                    onShowImage={onShowImage}
                    onReply={(id) => {
                      onReply!(id);
                    }}
                  />
                </div>
              ))}
          </div>
        );
      })}
    </Fragment>
  );
};

export default Posts;
