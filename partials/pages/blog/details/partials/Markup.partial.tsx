"use client";

import React, { useEffect, useMemo, useState } from "react";
import { generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import ImageResize from "tiptap-extension-resize-image";

import styles from "../page.module.scss";
import { GetASpaceBlogByIdQuery } from "@type/graphql";
import { LinkEmbed } from "library/tiptap/LinkEmbed";
import { ImageEditor } from "library/tiptap/ImageEditor";

const Markup = (props: {
  blog: GetASpaceBlogByIdQuery["getASpaceBlogById"];
}) => {
  const { blog } = props;
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    if (!blog || !blog.body) return;

    const content = JSON.parse(blog.body);
    const markup = generateHTML(content, [
      StarterKit,
      Link,
      TextAlign,
      ImageEditor,
      LinkEmbed,
    ]);

    setMarkup(markup);
  }, [blog]);

  return (
    <div
      className={styles.blog__content}
      dangerouslySetInnerHTML={{ __html: markup! }}
    />
  );
};

export default Markup;
