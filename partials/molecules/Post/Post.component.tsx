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

interface PostProps extends Message {
  postRef?: (node: HTMLDivElement) => void | null;
  /** Handler for displaying image in modal screen */
  onShowImage?: (image: string) => void;
  /** Handler for replying to a post */
  onReply?: (id: string) => void;
}

const Post: React.FC<PostProps> = (props) => {
  const { postRef, _id, senderProfile, space, images, content, replies, onShowImage, onReply } = props;

  const output = useEditorContent(content);
  return (
    <article ref={postRef} className={styles.post}>
      <Avatar size="4rem" src={senderProfile?.image} className="mr-20" />
      <div className={styles.post__content}>
        {/* {space ? <h3 className={styles.post__space}>{space}</h3> : null} */}
        <header className={styles.post__header}>
          <div className={styles.post__info}>
            <h4>{senderProfile?.displayName}</h4>
            {/* <span>{format(parseISO(+timestamp), "h:mm a")}</span> */}
          </div>
          <div className={styles.post__action}>
            <IconButton icon={faThumbTack} size={25} iconSize={15} />
            <IconButton icon={faFaceSmile} size={25} iconSize={15} />
            <IconButton icon={faReply} size={25} iconSize={15} onClick={() => onReply!(_id)} />
            <IconButton icon={faEllipsisV} size={25} iconSize={15} />
          </div>
        </header>
        <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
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
        <Post key={reply._id} {...reply} onShowImage={onShowImage} />
      ))}
    </Fragment>
  );
};

export default Post;

const data = [
  {
    _id: "USER^^65ac7e596192856279e252a4^^65ac7e596192856279e252a4^^2024-01-24T16:45:17.774Z",
    content:
      '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"Hello Unknown"}]}]}',
    createdAt: "2024-01-24T16:45:17.774Z",
    senderId: "65ac7e596192856279e252a4",
    senderProfile: {
      displayName: "Wahid Hoque",
      firstName: "Wahid",
      image: "",
      lastName: "Hoque",
      __typename: "UserProfile",
    },
    images: null,
    space: "professional",
    __typename: "Message",
    nested: false,
  },
  {
    _id: "USER^^65ac7e596192856279e252a4^^65ac7e596192856279e252a4^^2024-01-24T17:10:13.594Z",
    content:
      '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"Helllo Wahid"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
    createdAt: "2024-01-24T17:10:13.594Z",
    senderId: "65ac7e596192856279e252a4",
    senderProfile: {
      displayName: "Wahid Hoque",
      firstName: "Wahid",
      image: "",
      lastName: "Hoque",
      __typename: "UserProfile",
    },
    images: null,
    space: "professional",
    __typename: "Message",
    nested: false,
  },
  {
    _id: "USER^^65ac7e596192856279e252a4^^65ac7e596192856279e252a4^^2024-01-24T17:11:21.397Z",
    content:
      '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"Hello Wakil"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
    createdAt: "2024-01-24T17:11:21.397Z",
    senderId: "65ac7e596192856279e252a4",
    senderProfile: {
      displayName: "Wahid Hoque",
      firstName: "Wahid",
      image: "",
      lastName: "Hoque",
      __typename: "UserProfile",
    },
    images: null,
    space: "professional",
    __typename: "Message",
    nested: false,
  },
];
