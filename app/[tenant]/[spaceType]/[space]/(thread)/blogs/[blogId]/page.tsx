import React, { Fragment } from "react";
import styles from "./page.module.scss";
import { GET_BLOG, GET_BLOG_META } from "@graphql/blog.graphql";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { getClient } from "library/apollo/server";
import Markup from "./partials/Markup.partial";
import { Metadata, ResolvingMetadata } from "next";

interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}

export async function generateMetadata(
  { params }: BlogDetailsProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { space, blogId } = params;

  const client = getClient();
  const result = await client.query({
    query: GET_BLOG_META,
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });
  const blog = result.data?.getASpaceBlogById ?? null;

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: blog.title + " | Blog",
    openGraph: {
      images: ["/some-specific-page-image.jpg", ...previousImages],
    },
  };
}

const BlogDetails = async (props: BlogDetailsProps) => {
  const { space, blogId } = props.params;

  const client = getClient();
  const result = await client.query({
    query: GET_BLOG,
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });
  const blog = result.data?.getASpaceBlogById ?? null;

  return (
    <Fragment>
      <div className={styles.blog__details}>
        <h3 className={styles.blog__title}>{blog?.title}</h3>
        <div className={styles.blog__info}>
          <img src={blog?.author?.image!} alt="Author" />
          <span>{convertToRelativeTime(blog?.createdAt)}</span>
        </div>
        <Markup blog={blog} />
      </div>
    </Fragment>
  );
};

export default BlogDetails;
