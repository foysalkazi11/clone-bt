"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageEdit } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEye, faMessageLines } from "@fortawesome/pro-solid-svg-icons";
import {
  faClose,
  faEllipsisV,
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
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { getAvatarPath } from "configs/images";
import { useParams, useRouter } from "next/navigation";

type BlogFragment = GetAllFeaturedBlogsQuery["getAllFeaturedBlogs"]["blogs"][0];
const BlogHub = () => {
  const [activeTab, setActiveTab] = useState<"news" | "cards">("cards");
  const navigate = useNavigation();
  const router = useRouter();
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
        limit: 2,
      },
    },
  });

  const { data: allBlogs } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        forCard: true,
        spaceId: "home",
        limit: 20,
      },
    },
  });
  const featuredBlog = featured?.getAllFeaturedBlogs.blogs[0]!;
  return (
    <Fragment>
      <header className={styles.header}>
        <div className="flex items-center gap-4">
          <IconButton
            icon={faClose}
            variant="outline"
            onClick={() =>
              router.push(
                navigate.toSpace({
                  page: routes.library.stream,
                  keepContext: true,
                }),
              )
            }
          />
          <h2 className={styles.header__title}>
            <Icon icon={faMessageEdit} color="primary" />
            Blogs
          </h2>
        </div>
        {/* <div className={styles.tab}>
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
        </div> */}
        <IconButton icon={faEllipsisV} variant="outline" />
      </header>
      {activeTab === "news" ? (
        <div className="px-4 py-4">
          <div className="flex gap-4">
            <section className="w-1/2">
              <h3 className={styles.hub__heading}>Featured</h3>
              <Card
                height="100%"
                {...featuredBlog}
                href={navigate.toSpace({
                  page: routes.library.blogs,
                  extension: [featuredBlog?._id],
                })}
              />
            </section>
            <section className="w-1/2">
              <h3 className={styles.hub__heading}>Popular</h3>
              <ul className="flex flex-col gap-3">
                {popular?.getAllPopularBlogs.blogs.map((blog) => (
                  <List
                    key={blog._id}
                    {...blog}
                    href={navigate.toSpace({
                      page: routes.library.blogs,
                      extension: [blog._id],
                    })}
                    // className="mb-3 last:mb-0"
                  />
                ))}
              </ul>
            </section>
          </div>
          <section className="mt-4">
            <h3 className={styles.hub__heading}>Latest</h3>
            <ul className="columns-3">
              {latest?.getAllRecentBlogs.blogs.map((blog) => (
                <Card
                  key={blog._id}
                  {...blog}
                  href={navigate.toSpace({
                    page: routes.library.blogs,
                    extension: [blog._id],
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
                  extension: [blog._id, "comments"],
                })}
              />
            ))}
          </ul>
        </div>
      )}
    </Fragment>
  );
};

type ListProps = BlogFragment & { href: string; className?: string };
const List = (props: ListProps) => {
  const { href, title, description, coverImage, approveStatus, className } =
    props;
  return (
    <li className={className}>
      <Link href={href} className="h-20 flex gap-3 overflow-hidden">
        <img
          src={coverImage || BLOG_PLACEHOLDER}
          alt={title}
          className="h-full w-20 object-cover rounded-xl"
        />
        <div className={styles["list__content"]}>
          <div className={styles["list__header"]}>
            <span className={styles["list__date"]}>
              {approveStatus?.publishedAt
                ? format(parseISO(approveStatus?.publishedAt), "MMM d, yyyy")
                : ""}
            </span>
            <h2 className="line-clamp-1 font-semibold text-sm">{title}</h2>
          </div>
          <p className="line-clamp-2 text-xs ">{description}</p>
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
    height = "9.3750rem",
    title,
    description,
    coverImage,
    commentCounts,
    viewCounts,
    createdAt,
    author,
  } = props;

  const params = useParams<Params>();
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
          <h2 className={`${styles["card__title"]} line-clamp-1`}>{title}</h2>
          <p className={`${styles["card__description"]} line-clamp-2`}>
            {description}
          </p>
          <div className={styles["card__footer"]}>
            <div className="flex items-center gap-1">
              <Avatar
                src={getAvatarPath(params.tenant, author?._id!, {
                  domain: true,
                })}
                size={20}
              />
              <span className={styles["card__date"]}>
                {createdAt ? format(parseISO(createdAt), "MMM d, yyyy") : ""}
              </span>
            </div>
            <div className={styles.card__summary}>
              <span>
                <Icon icon={faMessageLines} className="mr-1" size={16} />
                {commentCounts}
              </span>
              <span>
                <Icon icon={faEye} className="mr-1" size={16} />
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
