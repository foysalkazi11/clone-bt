"use client";

import React, { Fragment, useMemo } from "react";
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
import { faMessagePen } from "@fortawesome/pro-solid-svg-icons";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import routes from "routes";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";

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
    <Fragment>
      <AdminHeader
        middleText="Blog"
        onClose={() => router.push(blogs)}
        middleIcon={faMessagePen}
      />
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
