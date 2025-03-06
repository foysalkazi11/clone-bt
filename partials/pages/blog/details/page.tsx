"use client";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import { GET_BLOG, GET_BLOG_META } from "@graphql/blog.graphql";
import { useQuery } from "@apollo/client";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Markup from "./partials/Markup.partial";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { getAvatarPath } from "configs/images";
import getUserName from "utils/string/userName";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageLines, faEye } from "@fortawesome/pro-regular-svg-icons";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Link from "next/link";

interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}

const BlogDetails = (props: BlogDetailsProps) => {
  const { tenant, space, blogId } = props.params;
  const isHome = space === "home";
  const { data, loading } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: isHome ? "" : blogId,
        spaceBlogObjectId: isHome ? blogId : "",
      },
    },
    fetchPolicy: "network-only",
  });
  const navigate = useNavigation();

  const blog = data?.getASpaceBlogById ?? null;

  return (
    <section className={styles.blog}>
      {loading ? (
        <BlogSkeleton />
      ) : (
        <div className={styles.blog__details}>
          <header>
            <h3 className={styles.blog__title}>{blog?.title}</h3>
            <p className={styles.blog__description}>{blog?.description}</p>
            <div className={styles.blog__info}>
              <h4>
                <Avatar
                  src={getAvatarPath(tenant, blog?.author?._id!, {
                    domain: true,
                  })}
                  size="2.8125rem"
                  className="mr-2"
                />
                {getUserName(blog?.author)}
              </h4>
              <div className={styles.blog__summary}>
                <Link
                  className="mr-2"
                  href={navigate.toSpace({
                    keepContext: true,
                    page: routes.library.blogs,
                    extension: [blogId, "comments"],
                  })}
                >
                  <Icon icon={faMessageLines} className="mr-1" size={16} />
                  {blog?.commentCounts || 0}
                </Link>
                <span>
                  <Icon icon={faEye} className="mr-1" size={16} />
                  {blog?.viewCounts || 0}
                </span>
              </div>
              {blog?.createdAt && (
                <i>{getDateAgo(parseISO(blog?.createdAt))}</i>
              )}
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
      <Skeleton className="mb-2" line={1} />
      <Skeleton line={20} />
    </Fragment>
  );
};
