/* eslint-disable react/no-unescaped-entities */
import { format } from "date-fns";
import React, { Fragment } from "react";

import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV, faFaceSmile, faThumbTack, faReply } from "@fortawesome/pro-regular-svg-icons";
import { faThumbTack as faThumbTackSolid } from "@fortawesome/pro-solid-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import { Maybe, Message } from "@type/graphql";
import { useSpace } from "hooks/useSpace";
import { useApolloClient, useMutation } from "@apollo/client";
import { SAVE_MESSAGE } from "@graphql/saved.graphql";

interface PostProps extends Message {
  /** If the post is a reply */
  isReply?: boolean;
  /** Reference to the post */
  postRef?: any;
  /** Handler for viewing all replies */
  onViewReply?: (id: string) => void;
  /** Handler for displaying image in modal screen */
  onShowImage?: (image: string) => void;
  /** Handler for replying to a post */
  onReply?: (id: string) => void;
}

const Post: React.FC<PostProps> = (props) => {
  const {
    postRef,
    _id,
    senderProfile,
    isReply,
    space,
    images,
    createdAt,
    content,
    replies,
    isPinned,
    onShowImage,
    onReply,
    onViewReply,
  } = props;

  const {
    isHome,
    space: { slug },
  } = useSpace();
  const output = useEditorContent(content!);

  const [saveMessage] = useMutation(SAVE_MESSAGE, {
    update(cache, { data }) {
      cache.modify({
        id: `Message:${_id}`,
        fields: {
          isPinned: () => data?.togglePinMessage ?? !isPinned,
        },
      });
    },
  });

  const onPinMessage = () => {
    saveMessage({
      variables: {
        input: {
          _id: _id!,
          space: slug,
        },
      },
      optimisticResponse: {
        togglePinMessage: !isPinned,
      },
    });
  };

  return (
    <article ref={postRef} style={isReply ? { padding: "1rem 0" } : {}} className={styles.post}>
      <Avatar size="4rem" src={senderProfile?.image} className="mr-20" />
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {isHome && !isReply && space ? <h3 className={styles.post__space}>{space}</h3> : null}
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>{senderProfile?.displayName}</h4>
              <span>{createdAt ? format(new Date(+createdAt), "h:mm a") : ""}</span>
            </div>
            <div className={styles.post__action}>
              <IconButton
                icon={isPinned ? faThumbTackSolid : faThumbTack}
                size={25}
                iconSize={15}
                onClick={onPinMessage}
              />
              <IconButton icon={faFaceSmile} size={25} iconSize={15} />
              {isReply ? null : <IconButton icon={faReply} size={25} iconSize={15} onClick={() => onReply!(_id!)} />}
              <IconButton icon={faEllipsisV} size={25} iconSize={15} />
            </div>
          </header>
          <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        </div>
        {images && images.length > 0 ? <Images images={images as Image[]} onShowImage={onShowImage} /> : null}
        {replies && replies.length > 0 ? (
          <Replies replies={replies} onShowImage={onShowImage!} onViewReply={() => onViewReply!(_id!)} />
        ) : null}
      </div>
    </article>
  );
};

interface ImagesProps {
  images?: Image[];
  onShowImage?: (image: string) => void;
}
const Images = ({ images, onShowImage }: ImagesProps) => {
  return (
    <div className={styles.image_list}>
      {images?.map((image) => (
        <button key={image.url} className={styles.image} onClick={() => onShowImage!(image.url!)}>
          <img src={image.url} alt="attachment" />
        </button>
      ))}
    </div>
  );
};

interface RepliesProps {
  replies: Message[];
  onShowImage: (image: string) => void;
  onViewReply?: any;
}
const Replies = (props: RepliesProps) => {
  const { replies, onShowImage, onViewReply } = props;
  return (
    <Fragment>
      <button className={styles.replies__all} onClick={onViewReply}>
        <span>{replies.length}</span>
      </button>
      {replies.map((reply) => (
        <Post key={reply._id} isReply {...reply} onShowImage={onShowImage} />
      ))}
    </Fragment>
  );
};

export default Post;
