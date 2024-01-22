import Modal from "@atomic/molecules/Modal/Modal.component";
import Post from "@atomic/molecules/Post/Post.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import { useState, useRef, useEffect } from "react";
import styles from "./Posts.module.scss";
import { GetSpaceMessagesQuery } from "@type/aws/graphql";

interface PostsProps {
  posts: GetSpaceMessagesQuery["listMessagesForSpace"]["items"];
  onFetchMore: () => void;
  onSubscribe: () => void;
}

const Posts = ({ posts, onFetchMore, onSubscribe }: PostsProps) => {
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
    <div className={styles.feed__posts}>
      <Modal show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" />
      </Modal>
      {posts?.map((post: any, index: any) => {
        return (
          <Post
            key={post._id}
            postRef={index === 0 ? observer! : null}
            id={post._id}
            name={post?.owner?.displayName}
            picture={post.owner?.image}
            timestamp={post?.createdAt}
            message={post.content}
            images={post.images as Image[]}
            onShowImage={openImage}
          />
        );
      })}
    </div>
  );
};

export default Posts;
