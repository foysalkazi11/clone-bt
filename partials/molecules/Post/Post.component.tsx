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

interface PostProps {
  postRef?: (node: HTMLDivElement) => void | null;
  id: string;
  space?: string;
  picture: string;
  name: string;
  timestamp: string;
  message?: string;
  attachment?: string;
  images?: Image[];
  /** Handler for displaying image in modal screen */
  onShowImage?: (image: string) => void;
  replies?: boolean;
}

const Post: React.FC<PostProps> = (props) => {
  const {
    postRef,
    space,
    timestamp = "12:45 PM",
    name = "Unknown",
    message = "",
    images,
    picture,
    replies = true,
    onShowImage,
  } = props;

  const output = useMemo(() => {
    if (!message) return "";
    try {
      const result = JSON.parse(message);
      return generateHTML(result, [
        StarterKit,
        TextAlign,
        Link,
        Image,
        Mention.configure({
          HTMLAttributes: {
            class: styles.post__mention,
          },
        }),
      ]);
    } catch (e) {
      return message;
    }
  }, [message]);

  return (
    <article ref={postRef} className={styles.post}>
      <Avatar size="4rem" src={picture} className="mr-20" />
      <div className={styles.post__content}>
        {space ? <h3 className={styles.post__space}>{space}</h3> : null}
        <header className={styles.post__header}>
          <div className={styles.post__info}>
            <h4>{name}</h4>
            {/* <span>{format(parseISO(+timestamp), "h:mm a")}</span> */}
          </div>
          <div className={styles.post__action}>
            <IconButton icon={faThumbTack} size={25} iconSize={15} />
            <IconButton icon={faFaceSmile} size={25} iconSize={15} />
            <IconButton icon={faReply} size={25} iconSize={15} />
            <IconButton icon={faEllipsisV} size={25} iconSize={15} />
          </div>
        </header>
        <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        {images && images.length > 0 ? <Images images={images} onShowImage={onShowImage} /> : null}
        {replies && <Replies onShowImage={onShowImage} />}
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
  onShowImage?: (image: string) => void;
}
const Replies = (props: RepliesProps) => {
  const { onShowImage } = props;
  return (
    <Fragment>
      <button className={styles.replies__all}>
        <span>6</span>
      </button>
      {data.map((post) => (
        <Post
          key={post._id}
          id={post._id}
          name={post?.senderProfile.displayName}
          picture={post?.senderProfile.image}
          timestamp={post?.createdAt}
          message={post.content}
          images={post.images as Image[]}
          onShowImage={onShowImage}
          replies={false}
        />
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
