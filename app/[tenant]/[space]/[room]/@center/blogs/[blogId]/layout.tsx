"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { Fragment, PropsWithChildren } from "react";

import styles from "./layout.module.scss";
import BlogList from "@atomic/templates/blogs/BlogList.template";

import useSwipe from "library/swipeable";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

import {
  faEllipsisV,
  faMessagePen,
  faPen,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { useRouter } from "next/navigation";
import routes from "routes";
import { useMutation, useQuery } from "@apollo/client";
import {
  DELETE_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import notification from "@atomic/atoms/Notification.component";

const BlogDetailsLayout = (props: PropsWithChildren<{ params: any }>) => {
  const { children } = props;
  const { space, blogId, actionType } = useParams<{
    space: string;
    blogId: string;
    actionType: string;
  }>();

  const { slug: roomId } = useRoom();

  const router = useRouter();
  const { toSpace } = useNavigation();

  const isMobile = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });
  const blog = data?.getASpaceBlogById ?? null;

  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: {
            input: {
              spaceId: space,
              roomSlug: roomId,
            },
          },
        },
        (prevCache) => {
          if (!prevCache) return;
          cache.evict({ id: `${blog?.__typename}:${blog?._id}` });
          return {
            getAllSpaceBlogs: {
              ...prevCache.getAllSpaceBlogs,
              blogs: prevCache.getAllSpaceBlogs.blogs.filter((item) => {
                return item._id !== blog?._id;
              }),
            },
          };
        },
      );
    },
  });

  // const blogs = toSpace({
  //   spaceType: blog?.spaceId?.spaceType,
  //   space: blog?.spaceId.slug,
  //   page: routes.library.blogs,
  // });

  const onDeleteBlog = async () => {
    try {
      await deleteBlog({
        variables: {
          input: {
            spaceId: space,
            spaceBlogId: blogId,
          },
        },
      });
      toastSuccess("Blog deleted successfully");
      router.push(toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to delete blog");
    }
  };

  return (
    <Fragment>
      <div
        style={getCenterWidth(left, right, isMobile)}
        className={styles.container}
        {...centerPanel}
      >
        <AdminHeader
          middleText="Blog"
          onClose={() => {
            router.push(
              toSpace({
                page: routes.library.blogs,
                ...(actionType ? { extension: [blogId] } : {}),
              }),
            );
          }}
          // onClose={() => }
          middleIcon={faMessagePen}
          rightSide={
            <Menu
              items={[
                {
                  title: "Edit",
                  icon: faPen,
                  url: toSpace({
                    page: routes.library.blogs,
                    extension: [blogId, "edit"],
                  }),
                },
                { title: "Delete", icon: faTrash, handler: onDeleteBlog },
              ]}
            >
              <IconButton
                icon={faEllipsisV}
                size={30}
                iconSize={20}
                // iconColor="#000000"
              />
            </Menu>
          }
        />

        {children}
      </div>
    </Fragment>
  );
};

export default BlogDetailsLayout;

const getCenterWidth = (left: boolean, right: boolean, isMobile: boolean) => {
  if (isMobile) return { width: "100%" };
  if (left && right) {
    return { width: "50%" };
  } else if (left && !right) {
    return { width: "83%" };
  } else if (!left && right) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};
