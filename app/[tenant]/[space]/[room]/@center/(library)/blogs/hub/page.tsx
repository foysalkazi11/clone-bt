"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageEdit } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faEllipsisV,
  faEye,
  faMessageLines,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faNewspaper,
  faTableCellsLarge,
} from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import {
  GET_BLOG,
  GET_FEATURED_BLOG,
  GET_LATEST_BLOG,
  GET_POPULAR_BLOGS,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { extend } from "lodash";
import { BLOG_PLACEHOLDER } from "data/placeholder";
import { format, parseISO } from "date-fns";
import Clamp from "@atomic/atoms/Clamp/Clamp.component";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { GetAllFeaturedBlogsQuery } from "@type/graphql";

type BlogFragment = GetAllFeaturedBlogsQuery["getAllFeaturedBlogs"]["blogs"][0];
const BlogHub = () => {
  const [activeTab, setActiveTab] = useState<"news" | "cards">("news");
  const navigate = useNavigation();
  const { data: featured } = useQuery(GET_FEATURED_BLOG, {
    variables: {
      input: {
        limit: 1,
      },
    },
  });
  const { data: popular } = useQuery(GET_POPULAR_BLOGS, {
    variables: {
      input: {
        limit: 4,
      },
    },
  });
  const { data: latest } = useQuery(GET_LATEST_BLOG, {
    variables: {
      input: {
        limit: 20,
      },
    },
  });

  const { data: allBlogs } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        forCard: true,
        spaceId: "home",
      },
    },
  });
  const featuredBlog = featured?.getAllFeaturedBlogs.blogs[0]!;
  return (
    <Fragment>
      <header className={styles.header}>
        <h2>
          <Icon icon={faMessageEdit} color="primary" />
          Blogs
        </h2>
        <div className={styles.tab}>
          <button
            className={activeTab === "news" ? styles.active : ""}
            onClick={() => setActiveTab("news")}
          >
            <Icon icon={faNewspaper} size={20} />
            News
          </button>
          <button
            className={activeTab === "cards" ? styles.active : ""}
            onClick={() => setActiveTab("cards")}
          >
            <Icon icon={faTableCellsLarge} size={20} />
            Cards
          </button>
        </div>
        <IconButton icon={faEllipsisV} variant="outline" />
      </header>
      {activeTab === "news" ? (
        <div className={styles.hub}>
          <section>
            <h3 className={styles.hub__heading}>Featured</h3>
            <Card
              height="21rem"
              {...featuredBlog}
              href={navigate.toSpace({
                page: routes.library.blogs,
                extension: [featuredBlog?.slug || ""],
              })}
            />
          </section>
          <section className={styles.popular}>
            <h3 className={styles.hub__heading}>Popular</h3>
            <ul>
              {popular?.getAllPopularBlogs.blogs.map((blog) => (
                <List
                  key={blog._id}
                  {...blog}
                  href={navigate.toSpace({
                    page: routes.library.blogs,
                    extension: [blog.slug],
                  })}
                />
              ))}
            </ul>
          </section>
          <section className={styles.latest}>
            <h3 className={styles.hub__heading}>Latest</h3>
            <ul>
              {latest?.getAllRecentBlogs.blogs.map((blog) => (
                <Card
                  key={blog._id}
                  {...blog}
                  href={navigate.toSpace({
                    page: routes.library.blogs,
                    extension: [blog.slug],
                  })}
                />
              ))}
            </ul>
          </section>
        </div>
      ) : (
        <div className={styles.all}>
          <ul>
            {allBlogs?.getAllSpaceBlogs.blogs.map((blog) => (
              <Card
                key={blog._id}
                {...blog}
                href={navigate.toSpace({
                  page: routes.library.blogs,
                  extension: [blog.slug],
                })}
              />
            ))}
          </ul>
        </div>
      )}
    </Fragment>
  );
};

type ListProps = BlogFragment & { href: string };
const List = (props: ListProps) => {
  const { href, title, description, coverImage, approveStatus } = props;
  return (
    <li>
      <Link href={href} className={styles["list"]}>
        <div className={styles["list__image-container"]}>
          <img
            src={coverImage || BLOG_PLACEHOLDER}
            alt={title}
            className={styles["list__image"]}
          />
        </div>
        <div className={styles["list__content"]}>
          <div className={styles["list__header"]}>
            <span className={styles["list__date"]}>
              {approveStatus?.publishedAt
                ? format(parseISO(approveStatus?.publishedAt), "MMM d, yyyy")
                : ""}
            </span>
            <h2 className={styles["list__title"]}>{title}</h2>
          </div>
          <p className={styles["list__description"]}>
            {description && description.length > 80
              ? `${description?.slice(0, 80)}...`
              : description}
          </p>
        </div>
      </Link>
    </li>
  );
};

type CardProps = BlogFragment & {
  height?: string;
  href: string;
};
const Card = (props: CardProps) => {
  const {
    height = "15rem",
    title,
    description,
    coverImage,
    commentCounts,
    viewCounts,
    approveStatus,
  } = props;
  // const date = format(parseISO(approveStatus?.publishedAt), "MM dd, yy");

  return (
    <Link href={props.href}>
      <div className={styles["card"]}>
        <div className={styles["card__image-container"]} style={{ height }}>
          <img
            src={coverImage || BLOG_PLACEHOLDER}
            alt={title}
            className={styles["card__image"]}
          />
        </div>
        <div className={styles["card__content"]}>
          <h2 className={styles["card__title"]}>
            {title && title.length > 50 ? `${title?.slice(0, 20)}...` : title}
          </h2>
          <p className={styles["card__description"]}>
            {description && description.length > 80
              ? `${description?.slice(0, 50)}...`
              : description}
          </p>
          <div className={styles["card__footer"]}>
            <span className={styles["card__date"]}>
              {approveStatus?.publishedAt
                ? format(parseISO(approveStatus?.publishedAt), "MMM d, yyyy")
                : ""}
            </span>
            <div className={styles.card__summary}>
              <span>
                <Icon icon={faMessageLines} className="mr-5" size={16} />
                {commentCounts}
              </span>
              <span>
                <Icon icon={faEye} className="mr-5" size={16} />
                {viewCounts}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogHub;
