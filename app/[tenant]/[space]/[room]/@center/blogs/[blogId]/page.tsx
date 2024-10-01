"use client";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import { GET_BLOG, GET_BLOG_META } from "@graphql/blog.graphql";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { getClient } from "library/apollo/server";
import Markup from "./partials/Markup.partial";
import { Metadata, ResolvingMetadata } from "next";
import { useQuery } from "@apollo/client";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}

const BlogDetails = (props: BlogDetailsProps) => {
  const { space, blogId } = props.params;

  const { data, loading } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });

  const blog = data?.getASpaceBlogById ?? null;

  return loading ? (
    <BlogSkeleton />
  ) : (
    <div className={styles.blog__details}>
      <header>
        <h3 className={styles.blog__title}>{blog?.title}</h3>
        <div className={styles.blog__info}>
          <img src={blog?.author?.image!} alt="Author" />
          <span>{convertToRelativeTime(blog?.createdAt)}</span>
        </div>
      </header>
      <Markup blog={blog!} />
    </div>
  );
};

export default BlogDetails;

const BlogSkeleton = () => {
  return (
    <Fragment>
      <Skeleton className="mb-20" line={1} />
      <Skeleton line={20} />
    </Fragment>
  );
};
