import Modal from "@atomic/molecules/Modal/Modal.component";
import Post from "@atomic/molecules/Post/Post.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useState, useRef, useEffect, Fragment } from "react";
import styles from "./Posts.module.scss";
import { ICommonMessage, Message } from "@type/graphql";

interface PostsProps {
  posts: Array<Message>;
  replyId?: string;
  onReply?: (id: string) => void;
  onViewReply?: (id: string) => void;
  onFetchMore: () => void;
  onSubscribe: () => void;
}

const Posts = (props: PostsProps) => {
  const { posts, replyId, onFetchMore, onSubscribe, onReply, onViewReply } = props;
  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");

  const observer = useIntersectionObserver(onFetchMore);

  const ref = useRef(false);
  useEffect(() => {
    // We set setTimeout becuase of apollo error
    setTimeout(() => {
      if (!ref.current) {
        onSubscribe();
        ref.current = true;
      }
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  return (
    <Fragment>
      <Modal show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" />
      </Modal>
      {posts?.map((post, index) => {
        return (
          <div key={post._id} style={{ backgroundColor: post._id === replyId ? "#fff8f6" : "" }}>
            <Post
              {...post}
              postRef={index === posts.length - 1 ? observer! : null}
              onShowImage={openImage}
              onReply={onReply}
              onViewReply={onViewReply}
            />
          </div>
        );
      })}
    </Fragment>
  );
};

export default Posts;
