/* eslint-disable react/no-unescaped-entities */
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import { format, parseISO } from "date-fns";
import React, { Fragment, useMemo } from "react";

import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV, faFaceSmile, faThumbTack, faReply } from "@fortawesome/pro-regular-svg-icons";
import Mention from "@tiptap/extension-mention";
import useEditorContent from "hooks/utils/useEditorContent";
import { Message } from "@type/graphql";
import { useSpace } from "hooks/useSpace";

interface PostProps extends Message {
  /** If the post is a reply */
  isReply?: boolean;
  /** Reference to the post */
  postRef?: (node: HTMLDivElement) => void | null;
  /** Handler for displaying image in modal screen */
  onShowImage?: (image: string) => void;
  /** Handler for replying to a post */
  onReply?: (id: string) => void;
}

const Post: React.FC<PostProps> = (props) => {
  const { postRef, _id, senderProfile, isReply, space, images, createdAt, content, replies, onShowImage, onReply } =
    props;

  const { isHome } = useSpace();
  const output = useEditorContent(content);

  return (
    <article ref={postRef} style={isReply ? { padding: "1rem 0" } : {}} className={styles.post}>
      <Avatar size="4rem" src={senderProfile?.image} className="mr-20" />
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {isHome && !isReply && space ? <h3 className={styles.post__space}>{space}</h3> : null}
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>{senderProfile?.displayName}</h4>
              <span>{format(new Date(+createdAt), "h:mm a")}</span>
            </div>
            <div className={styles.post__action}>
              <IconButton icon={faThumbTack} size={25} iconSize={15} />
              <IconButton icon={faFaceSmile} size={25} iconSize={15} />
              {isReply ? null : <IconButton icon={faReply} size={25} iconSize={15} onClick={() => onReply!(_id)} />}
              <IconButton icon={faEllipsisV} size={25} iconSize={15} />
            </div>
          </header>
          <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        </div>
        {images && images.length > 0 ? <Images images={images} onShowImage={onShowImage} /> : null}
        {replies && replies.length > 0 ? <Replies replies={replies} onShowImage={onShowImage} /> : null}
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
}
const Replies = (props: RepliesProps) => {
  const { replies, onShowImage } = props;
  return (
    <Fragment>
      <button className={styles.replies__all}>
        <span>{replies.length}</span>
      </button>
      {replies.map((reply) => (
        <Post key={reply._id} isReply {...reply} onShowImage={onShowImage} />
      ))}
    </Fragment>
  );
};

export default Post;
