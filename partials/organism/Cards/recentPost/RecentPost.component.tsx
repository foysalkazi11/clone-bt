import { BlogFragment } from "@type/graphql";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./ReacentPost.module.scss";
import { BLOG_PLACEHOLDER } from "data/placeholder";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEye } from "@fortawesome/pro-light-svg-icons";
import { getAvatarPath } from "configs/images";
import { parseISO, format } from "date-fns";

type CardProps = BlogFragment & {
  height?: string;
  href: string;
};
const RecentPost = (props: CardProps) => {
  const {
    height = "",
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
  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };
  return (
    <Link href={props.href}>
      <div className={styles["card"]}>
        <div className={styles["card__image-container"]}>
          <img
            src={
              isValidUrl(coverImage || "")
                ? coverImage || BLOG_PLACEHOLDER
                : BLOG_PLACEHOLDER
            }
            alt={"cover Image"}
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
              <span className={styles["card__date"]}>
                {createdAt ? format(parseISO(createdAt), "MMM d, yyyy") : ""}
              </span>
            </div>
            <div className={styles.card__summary}>
              {/* <span>
                <Icon icon={faMessageLines} className="mr-1" size={16} />
                {commentCounts}
              </span> */}
              <span>
                <Icon icon={faEye} className="mr-1" size={16} />
                {viewCounts}
              </span>
              <Avatar
                src={getAvatarPath(params.tenant, author?._id!, {
                  domain: true,
                })}
                size={20}
              />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RecentPost;
