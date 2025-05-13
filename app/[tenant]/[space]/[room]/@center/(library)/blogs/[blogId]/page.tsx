"use client";
import { useMutation, useQuery } from "@apollo/client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import BlogDetails from "@atomic/pages/blog/details/page";
import {
  faEllipsisV,
  faEyeSlash,
  faMessagePen,
  faPen,
  faTrash,
} from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { useUser } from "context/Auth.context";
import { useRoom } from "context/Room.context";
import useNavigation from "hooks/useNavigation";
import notification from "library/notification";
import { toastSuccess } from "library/toast";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import routes from "routes";
interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}
const BlogDetailsPage = (props: BlogDetailsProps) => {
  const { tenant, space, blogId } = props.params;

  const navigate = useNavigation();
  const router = useRouter();
  const { id } = useUser();

  const isHome = space === "home";
  const { slug: roomId } = useRoom();
  const { data, loading } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: isHome ? "" : blogId,
        spaceBlogObjectId: isHome ? blogId : "",
      },
    },
    fetchPolicy: "cache-and-network",
  });

  const blog = data?.getASpaceBlogById ?? null;
  const isAuthor = id === data?.getASpaceBlogById?.author?._id;

  const [editBlog] = useMutation(EDIT_SPACE_BLOG);
  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      if (!blog) return;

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
      router.push(navigate.toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to delete blog");
    }
  };

  const onUnpublishBlog = async () => {
    try {
      await editBlog({
        variables: {
          input: {
            //@ts-ignore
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
      router.push(navigate.toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to unpublish blog");
    }
  };

  return (
    <Fragment>
      <AdminHeader
        middleText="Blog"
        onClose={() => {
          router.push(
            navigate.toSpace({
              page: routes.library.blogs,
              keepContext: true,
            }),
          );
        }}
        middleIcon={faMessagePen}
        rightSide={
          isAuthor ? (
            <Menu
              items={[
                {
                  title: "Edit",
                  icon: faPen,
                  url: navigate.toSpace({
                    page: routes.library.blogs,
                    extension: [blogId, "edit"],
                    keepContext: true,
                  }),
                },
                { title: "Delete", icon: faTrash, handler: onDeleteBlog },
                ...(blog?.isPublished
                  ? [
                      {
                        title: "Unpublish",
                        icon: faEyeSlash,
                        handler: onUnpublishBlog,
                      },
                    ]
                  : []),
              ]}
            >
              <IconButton icon={faEllipsisV} size={30} iconSize={20} />
            </Menu>
          ) : (
            <span>&nbsp;</span>
          )
        }
      />
      <BlogDetails params={props.params} />
    </Fragment>
  );
};

export default BlogDetailsPage;
