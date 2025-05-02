import React from "react";
import styles from "./Blog.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageLines, faEye } from "@fortawesome/pro-solid-svg-icons";
import { BlogFragment } from "@type/graphql";
import { getAvatarPath } from "configs/images";
import { BLOG_PLACEHOLDER } from "data/placeholder";
import { parseISO } from "date-fns";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";

type BlogProps = BlogFragment & {
  height?: string;
  href: string;
};
const Blog = (props: BlogProps) => {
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

export default Blog;
