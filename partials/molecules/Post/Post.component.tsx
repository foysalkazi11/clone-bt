/* eslint-disable react/no-unescaped-entities */
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import { format, parseISO } from "date-fns";
import React, { useMemo } from "react";

import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";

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
}

const Post: React.FC<PostProps> = (props) => {
  const {
    postRef,
    id,
    space,
    timestamp = "12:45 PM",
    name = "Unknown",
    message = "",
    images,
    picture,
    onShowImage,
  } = props;

  const output = useMemo(() => {
    if (!message) return "";
    try {
      const result = JSON.parse(message);
      return generateHTML(result, [StarterKit, TextAlign, Link, Image]);
    } catch (e) {
      return message;
    }
  }, [message]);

  return (
    <article ref={postRef} className={styles.post}>
      <Avatar size="4rem" src={picture} className="mr-20" />
      <div className={styles.post__content}>
        {space && <h3 className={styles.post__space}>{space}</h3>}
        <div className={styles.post__info}>
          <h4>{name}</h4>
          <span>{format(parseISO(timestamp), "h:mm a")}</span>
        </div>
        <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        <div className={styles.post__images}>
          {images?.map((image) => (
            <button key={image.url} className={styles.post__image} onClick={() => onShowImage!(image.url!)}>
              <img src={image.url} alt="attachment" />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};

export default Post;
