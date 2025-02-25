"use client";
import React, { Fragment, PropsWithChildren } from "react";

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
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import notification from "library/notification";
import { faEyeSlash } from "@fortawesome/pro-regular-svg-icons";

const BlogDetailsLayout = (props: PropsWithChildren<{ params: any }>) => {
  const { children } = props;
  const { space, blogId, actionType } = useParams<{
    space: string;
    blogId: string;
    actionType: string;
  }>();

  const { slug: roomId } = useRoom();

  const router = useRouter();
  const params = useParams<
    Params & {
      blogId: string;
      actionType: "edit" | "create";
    }
  >();
  const { toSpace } = useNavigation();

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });
  const blog = data?.getASpaceBlogById ?? null;
  const [editBlog] = useMutation(EDIT_SPACE_BLOG);
  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.evict({ id: `${blog?.__typename}:${blog?._id}` });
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

  const onUnpublishBlog = async () => {
    try {
      await editBlog({
        variables: {
          input: {
            spaceId: blog?.spaceId.slug!,
            editId: blogId,
            editableObject: {
              isPublished: false,
              isDraft: true,
            },
          },
        },
      });
      toastSuccess("Blog unpublished successfully");
      router.push(toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to unpublish blog");
    }
  };

  return children;
  return (
    <Fragment>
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
        middleIcon={faMessagePen}
        rightSide={
          params.actionType !== "create" ? (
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
                {
                  title: "Unpublish",
                  icon: faEyeSlash,
                  handler: onUnpublishBlog,
                },
              ]}
            >
              <IconButton icon={faEllipsisV} size={30} iconSize={20} />
            </Menu>
          ) : (
            <span>&nbsp;</span>
          )
        }
      />
      {children}
    </Fragment>
  );
};

export default BlogDetailsLayout;
