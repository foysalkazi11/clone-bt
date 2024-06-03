import { useMutation } from "@apollo/client";
import {
  faArrowDownArrowUp,
  faEllipsisV,
  faPen,
  faTrash,
  faUserPlus,
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React, { Fragment } from "react";

import styles from "./List.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { DELETE_SPACE_BLOG, GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import routes from "routes";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { BlogsQuery } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import usePanelNavigation from "hooks/usePanelNavigation";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
const numberArray = createNumArray(5);

type Blogs = BlogsQuery["getAllSpaceBlogs"];
const BlogList = ({
  blogs,
  loading = false,
}: {
  blogs: Blogs;
  loading?: boolean;
}) => {
  return (
    <Fragment>
      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{blogs?.length || 0} Results</span>
          <button>
            <Icon icon={faArrowDownArrowUp} size={15} /> Sort
          </button>
        </div>
        {loading ? (
          <BlogListSkeleton />
        ) : (
          blogs?.map((blog) => <Blog key={blog?._id} {...blog} />)
        )}
      </div>
    </Fragment>
  );
};

const BlogListSkeleton = () =>
  numberArray.map((num) => <Blog.Skeleton key={num} />);

const Blog = (props: Blogs[number]) => {
  const { id } = useSpace();

  const { toSpace } = useNavigation();
  const navigate = usePanelNavigation("center");

  const {
    __typename,
    _id,
    slug,
    title,
    description,
    author,
    spaceId,
    createdAt,
    updatedAt,
  } = props;

  const blogRoute = toSpace({
    spaceType: spaceId.spaceType,
    space: spaceId.slug,
    page: routes.library.blogs,
    extension: [slug],
  });

  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.updateQuery(
        { query: GET_SPACE_BLOGS, variables: { spaceId: id } },
        (prevCache) => {
          if (!prevCache) return;
          cache.evict({ id: `${__typename}:${_id}` });
          return {
            getAllSpaceBlogs: prevCache.getAllSpaceBlogs.filter((blog) => {
              return blog._id !== _id;
            }),
          };
        },
      );
    },
  });

  const onDeleteBlog = () => {
    deleteBlog({
      variables: {
        input: {
          spaceId: id,
          spaceBlogId: _id,
        },
      },
    });
  };

  return (
    <article className={styles.blog}>
      <div className={styles.blog__content}>
        <button onClick={() => navigate(blogRoute)}>
          <Link href={blogRoute}>{title}</Link>
        </button>
        <p>{description}</p>
        <div className={styles.blog__details}>
          <Avatar src={author.image!} size="2rem" className="mr-10" />
          <span>{convertToRelativeTime(createdAt)}</span>
        </div>
      </div>
      <Menu
        items={[
          {
            icon: faPen,
            title: "Edit",
            url: `${blogRoute}/edit`,
          },
          {
            icon: faTrash,
            title: "Delete",
            handler: onDeleteBlog,
          },
        ]}
      >
        <IconButton icon={faEllipsisV} variant="fade" size={25} iconSize={18} />
      </Menu>
    </article>
  );
};

const BlogSkeleton = () => {
  return (
    <div className={styles.blogSkeleton}>
      <Skeleton line={1} width={"50%"} />
      <div className={styles.blogSkeleton__content}>
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
      <Skeleton circle width={20} height={20} />
    </div>
  );
};

Blog.Skeleton = BlogSkeleton;

export default BlogList;
