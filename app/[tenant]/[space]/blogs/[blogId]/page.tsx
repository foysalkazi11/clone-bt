"use client";

import React, { useMemo } from "react";
import styles from "./page.module.scss";
import { Editor, generateHTML } from "@tiptap/react";
import { useQuery } from "@apollo/client";
import { GET_BLOG } from "@graphql/blog.graphql";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { useParams } from "next/navigation";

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
    return generateHTML(content, [StarterKit, Link, TextAlign]);
  }, [blog]);

  return (
    <div className={styles.blog__details}>
      {!loading && (
        <div className={styles.blog}>
          <h3 className={styles.blog__title}>{blog?.title}</h3>
          <div className={styles.blog__info}>
            <img src={blog?.author?.image!} alt="Author" />
            <span>10 days ago</span>
          </div>
          <div className={styles.blog__content} dangerouslySetInnerHTML={{ __html: markup! }} />
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
