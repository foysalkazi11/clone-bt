"use client";
import React, { use, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import BlogDetails from "@atomic/pages/blog/details/page";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import routes from "routes";
import { useRouter } from "next/navigation";
import {
  faEllipsisV,
  faPen,
  faPencil,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useNavigation from "hooks/useNavigation";
import { useRoom } from "context/Room.context";
import { useMeetupContext } from "context/Meetup.context";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { useMutation, useQuery } from "@apollo/client";
import notification from "library/notification";
import {
  DELETE_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { toastSuccess } from "library/toast";

const BlogDetailsPage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE) as Params & { blogId?: string; actionType?: string };
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const { toSpace } = useNavigation();
  const space = params.space ?? "";
  const blogId = params.blogId ?? "";
  const actionType = params.actionType ?? "create";
  const room = params.room ?? "";
  const meetup = params.meetup ?? "";
  const isEdit = actionType === "edit";
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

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
              roomSlug: room,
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
    <>
      <Actionbar
        onCustomBack={() => router.back()}
        title="Blog Details"
        // searchboxProps={{
        //   value: searchTerm,
        //   onChange: (e) => setSearchTerm(e.target.value.trim()),
        //   onReset: () => setSearchTerm(""),
        // }}
      >
        <Menu
          items={[
            {
              title: "Edit",
              icon: faPen,
              url: toSpace(
                {
                  page: routes.library.blogs,
                  extension: [blogId, "edit"],
                },
                isRoom,
                isMeetup,
              ),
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

        {/* <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        /> */}
      </Actionbar>
      <BlogDetails params={{ ...params, blogId, space }} />
    </>
  );
};

export default BlogDetailsPage;
