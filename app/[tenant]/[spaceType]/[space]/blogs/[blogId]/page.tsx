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
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faClose, faTimes } from "@fortawesome/pro-light-svg-icons";
import { faMessagePen } from "@fortawesome/pro-regular-svg-icons";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import routes from "routes";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";

const BlogDetails = () => {
  const router = useRouter();
  const { toSpace } = useNavigation();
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

  const blogRoute = toSpace({
    spaceType: blog?.spaceId?.spaceType,
    space: blog?.spaceId.slug,
    page: routes.library.blogs,
    extension: [blog?.slug || ""],
  });
  const blogs = toSpace({
    spaceType: blog?.spaceId?.spaceType,
    space: blog?.spaceId.slug,
    page: routes.library.blogs,
  });

  return (
    <div className={styles.blog__details}>
      {!loading && (
        <div className={styles.blog}>
          <div className={styles.blog__iconContainer}>
            <IconButton
              onClick={() => router.push(blogs)}
              iconColor="#707070"
              iconSize={12}
              variant="outline"
              size={21}
              icon={faTimes}
            />
            <div
              // onClick={() => router.push(`${blogRoute}/edit`)}
              className={styles.blog__blogTextContainer}
            >
              <IconButton iconColor="#fe5d1f" iconSize={21} icon={faMessagePen} size={21} />
              <p className={styles.blog__blogTextContainer__text}>Blog</p>
            </div>

            <span />
          </div>
          <h3 className={styles.blog__title}>{blog?.title}</h3>
          <div className={styles.blog__info}>
            <img src={blog?.author?.image!} alt="Author" />
            <span>{convertToRelativeTime(blog?.createdAt)}</span>
          </div>
          <div className={styles.blog__content} dangerouslySetInnerHTML={{ __html: markup! }} />
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
