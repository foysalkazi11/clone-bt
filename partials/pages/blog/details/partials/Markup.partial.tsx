"use client";

import React, { useEffect, useMemo, useState } from "react";
import { generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";

import styles from "../page.module.scss";
import { GetASpaceBlogByIdQuery } from "@type/graphql";
import { LinkEmbed } from "library/tiptap/LinkEmbed";
import { ImageEditor } from "library/tiptap/ImageEditor";
import { useUser } from "context/Auth.context";

const Markup = (props: {
  blog: GetASpaceBlogByIdQuery["getASpaceBlogById"];
}) => {
  const { blog } = props;
  const { id } = useUser();
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    if (!blog) return;
    if (!blog.body && !blog.draftBody) return;
    const isAuthor = blog.author?._id === id;
    const content = JSON.parse(isAuthor ? blog.draftBody! : blog.body!);
    if (!content) return;
    const markup = generateHTML(content, [
      StarterKit,
      Link,
      TextAlign,
      ImageEditor,
      LinkEmbed,
    ]);

    setMarkup(markup);
  }, [blog, id]);

  return (
    <div
      className={styles.blog__content}
      dangerouslySetInnerHTML={{ __html: markup! }}
    />
  );
};

export default Markup;
