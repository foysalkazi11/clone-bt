"use client";

import React, { Fragment, useMemo } from "react";
import styles from "./page.module.scss";
import { generateHTML } from "@tiptap/react";
import { useQuery } from "@apollo/client";
import { GET_BLOG } from "@graphql/blog.graphql";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { useParams } from "next/navigation";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import Image from "@tiptap/extension-image";
import ImageResize from "tiptap-extension-resize-image";

const BlogDetails = () => {
  const { space, blogId } = useParams<{ space: string; blogId: string }>();

  const { data, loading } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });
  const blog = data?.getASpaceBlogById ?? null;
  const markup = useMemo(() => {
    if (!blog || !blog.body) return;

    const content = JSON.parse(blog.body);
    return generateHTML(content, [
      StarterKit,
      Link,
      TextAlign,
      Image,
      ImageResize,
    ]);
  }, [blog]);

  return (
    <Fragment>
      <div className={styles.blog__details}>
        {!loading && (
          <div className={styles.blog}>
            <h3 className={styles.blog__title}>{blog?.title}</h3>
            <div className={styles.blog__info}>
              <img src={blog?.author?.image!} alt="Author" />
              <span>{convertToRelativeTime(blog?.createdAt)}</span>
            </div>
            <div
              className={styles.blog__content}
              dangerouslySetInnerHTML={{ __html: markup! }}
            />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default BlogDetails;
