/* eslint-disable react/no-unescaped-entities */
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import { format, parseISO } from "date-fns";
import React, { useMemo } from "react";

import styles from "./Post.module.scss";

interface PostProps {
  postRef?: (node: HTMLDivElement) => void;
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
  const { postRef, id, space, timestamp, name, message, attachment, picture, images, onShowImage } = props;

  const output = useMemo(() => {
    try {
      const result = JSON.parse(message);
      return generateHTML(result, [StarterKit, TextAlign, Link, Image]);
    } catch (e) {
      return message;
    }
  }, [message]);

  return (
    <div ref={postRef} className={styles.post}>
      <img className={styles.post__profile} src={picture} alt="Profile Picture" />
      <div className={styles.post__content}>
        {space && <h3 className={styles.post__space}>{space}</h3>}
        <div className={styles.post__info}>
          <h4>{name}</h4>
          <span>{format(parseISO(timestamp), "h:mm a")}</span>
        </div>
        <div className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        <div className={styles.post__images}>
          {images?.map((image) => (
            <button key={image.url} className={styles.post__image} onClick={() => onShowImage(image.url)}>
              <img src={image.url} alt="attachment" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

Post.defaultProps = {
  name: "Gabriel Braun",
  picture: "https://blending-spaces.netlify.app/img/Gabriel.png",
  timestamp: "12:45 PM",
  message: null,
};

export default Post;
