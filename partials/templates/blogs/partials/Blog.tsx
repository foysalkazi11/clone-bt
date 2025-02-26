import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { ImageSkeleton } from "@atomic/templates/contents/ContentList.component";
import {
  faBarsStaggered,
  faCommentLines,
  faEllipsisV,
  faPen,
  faTrash,
  faCheckCircle,
  faCalendarDays,
} from "@fortawesome/pro-solid-svg-icons";
import { getAvatarPath } from "configs/images";
import { usePanel } from "context/Panel.context";
import { useTenant } from "context/Tenant.context";
import { DEFAULT_BLOG_PLACEHOLDER } from "data/icons";
import { useRouter } from "next-nprogress-bar";
import { TSingleBlog } from "../types";

import styles from "../BlogList.module.scss";
import useBlogFunctionality from "../hooks/useBlog";
import useDelete from "../hooks/useDelete";
import { MediaTypeEnum, LinkTypeEnum } from "@type/graphql";
import addContentToStream from "utils/storage/addContentToStream";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useParams } from "next/navigation";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { useShelfSuggestions } from "hooks/api/useShelf";
import { useState } from "react";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO, format } from "date-fns";

type Blog = TSingleBlog & {
  blogView: "blogGridViewContainer" | "blogListViewContainer";
  handleShowModal?: (content: TSingleBlog) => void;
};
const BlogView = (props: Blog) => {
  const {
    _id,
    slug,
    spaceId,
    title,
    author,
    createdAt,
    coverImage,
    isDraft,
    publishDate,
    blogView = "blogGridViewContainer",
    handleShowModal,
  } = props;
  const { name: tenantName, slug: tenantSlug } = useTenant();
  const router = useRouter();
  const { navigate } = usePanel();
  const navigation = useNavigation();
  const onDeleteBlog = useDelete();
  const [getShelves, addToShelf] = useShelfSuggestions();
  const { blogRoute, blogCommentsRoute } = useBlogFunctionality(props);
  const params = useParams<Params>();
  const isRoom = params.room !== "room";
  const isMeetup = false;

  const [shelves, setShelves] = useState<any[]>([]);

  const handleNavigateBlogDetails = (props: TSingleBlog) => {
    if (props.view === "modalView") {
      console.log({ buttonClick: props });
      handleShowModal?.(props);
    } else {
      navigate("center", blogRoute);
      router.push(blogRoute);
    }
  };

  function getBlogMetaData() {
    return {
      blogId: _id,
      url: `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/embed/blog?id=${_id}&tenant=${tenantSlug}`,
      name: props.title,
      description: props.description,
      type: "html",
      image: props.coverImage || DEFAULT_BLOG_PLACEHOLDER,
      mediaType: MediaTypeEnum.Link,
      linkMetaData: {
        canEmbed: true,
        platform: {
          name: tenantName,
          favicon:
            "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/icons/blog_icon.svg",
        },
      },
      linkType: LinkTypeEnum.Blog,
    };
  }

  return (
    <article
      className={`${styles[`${blogView}__contentContainer`]}`}
      onClick={() => {
        handleNavigateBlogDetails(props);
      }}
    >
      <img
        className={`${styles[`${blogView}__coverImage`]}`}
        src={coverImage || DEFAULT_BLOG_PLACEHOLDER}
        alt={title}
      />

      <div className={`${styles[`${blogView}__content`]}`}>
        <button className={`${styles[`${blogView}__title`]}`}>
          <h2
            className={`truncate ${blogView === "blogGridViewContainer" ? "line-clamp-two" : "line-clamp-one"}`}
          >
            {title}
          </h2>
        </button>
        {/* <p>{description}</p> */}
        <footer className={`${styles[`${blogView}__footer`]}`}>
          <div className="flex items-center gap-2">
            <Avatar
              src={getAvatarPath(tenantSlug, author?._id || "", {
                domain: true,
              })}
              size="1.5000rem"
            />
            {isDraft ? (
              <span>
                <Icon
                  icon={faCheckCircle}
                  size={14}
                  className="mr-1"
                  color="var(--color-pending)"
                />
                Draft
              </span>
            ) : publishDate ? (
              <span>
                <Icon
                  icon={faCalendarDays}
                  size={14}
                  className="mr-1"
                  color="var(--color-pending)"
                />
                {publishDate && format(parseISO(publishDate), "MM.dd.yy")}
              </span>
            ) : (
              <span>{createdAt && getDateAgo(parseISO(createdAt))}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Icon
              className={styles.icon}
              icon={faCommentLines}
              onClick={(e) => {
                router.push(blogCommentsRoute);
                e.stopPropagation();
              }}
            />

            <Menu
              onOpen={() => {
                getShelves(_id).then((res) => {
                  setShelves(res.data?.checkExistenceOfAMediaInShelves || []);
                });
              }}
              items={[
                {
                  title: "Add to Shelf",
                  icon: faFolders,
                  submenu: shelves?.map((shelf) => ({
                    title: shelf.name,
                    icon: faFolders,
                    isSelected: shelf.isExist,
                    handler() {
                      if (shelf.isExist) return;
                      addToShelf({
                        archiveId: shelf._id,
                        files: [getBlogMetaData()],
                      });
                    },
                  })),
                },

                {
                  icon: faBarsStaggered,
                  title: "Add To Stream",
                  handler: () => {
                    const metadata = getBlogMetaData();
                    const uid = addContentToStream(metadata);
                    router.push(
                      navigation.toSpace(
                        {
                          page: routes.library.blogs,
                          queryParams: {
                            [SearchParams.MESSAGE_SHARE_POINTER]: uid,
                          },
                        },
                        isRoom,
                        isMeetup,
                      ),
                    );
                  },
                },

                {
                  icon: faPen,
                  title: "Edit",
                  url: `${blogRoute}/edit`,
                },
                {
                  icon: faTrash,
                  title: "Delete",
                  handler: () => onDeleteBlog(_id!, slug!, spaceId.slug!),
                },
              ]}
            >
              <Icon
                icon={faEllipsisV}
                onClick={(e) => e.stopPropagation()}
                className={styles.icon}
              />
            </Menu>
          </div>
        </footer>
      </div>
    </article>
  );
};

BlogView.Skeleton = ImageSkeleton;

export default BlogView;
