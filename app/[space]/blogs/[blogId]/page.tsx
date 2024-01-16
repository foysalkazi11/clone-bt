import React, { useMemo } from "react";
import styles from "./page.module.scss";
import { Editor } from "@tiptap/react";

interface BlogDetailsProps {
  blog: any;
  editor: Editor;
}

const blog = {
  _id: 1,
  title: "title",
  description: "description",
  content: "content",
  body: "",
  author: { image: "" },
};

const BlogDetails = () => {
  const editor = null;
  const markup = useMemo(() => {
    if (!blog) return;

    const content = JSON.parse(blog.body);
    editor.commands.setContent(content);
    return editor.getHTML();
  }, [editor]);

  return (
    <div className={styles.blog__details}>
      <div className={styles.blog}>
        <h3 className={styles.blog__title}>{blog?.title}</h3>
        <div className={styles.blog__info}>
          <img src={blog?.author?.image} alt="Author" />
          <span>10 days ago</span>
        </div>
        <div className={styles.blog__content} dangerouslySetInnerHTML={{ __html: markup }} />
      </div>
    </div>
  );
};

export default BlogDetails;
