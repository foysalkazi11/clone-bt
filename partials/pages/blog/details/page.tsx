"use client";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import { GET_BLOG, GET_BLOG_META } from "@graphql/blog.graphql";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { getClient } from "library/apollo/server";
import { Metadata, ResolvingMetadata } from "next";
import { useQuery } from "@apollo/client";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Markup from "./partials/Markup.partial";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { getAvatarPath } from "configs/images";
import getUserName from "utils/string/userName";

interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}

const BlogDetails = (props: BlogDetailsProps) => {
  const { tenant, space, blogId } = props.params;

  const { data, loading } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });

  const blog = data?.getASpaceBlogById ?? null;

  return (
    <section className={styles.blog}>
      {loading ? (
        <BlogSkeleton />
      ) : (
        <div className={styles.blog__details}>
          <header>
            <h3 className={styles.blog__title}>{blog?.title}</h3>
            <div className={styles.blog__info}>
              <Avatar
                src={getAvatarPath(tenant, blog?.author._id!, {
                  domain: true,
                })}
                size="3rem"
                className="mr-10"
              />
              <h4>{getUserName(blog?.author)}</h4>
              <span>{convertToRelativeTime(blog?.createdAt)}</span>
            </div>
          </header>
          <Markup blog={blog!} />
        </div>
      )}
    </section>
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
