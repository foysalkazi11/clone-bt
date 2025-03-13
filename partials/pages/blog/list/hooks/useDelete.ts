import { useMutation } from "@apollo/client";
import { DELETE_SPACE_BLOG, GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { useRoom } from "context/Room.context";

const useDelete = () => {
  const { slug: roomId } = useRoom();

  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG);
  const onDeleteBlog = (blogId: string, space: string) => {
    deleteBlog({
      variables: {
        input: {
          spaceId: space,
          roomSlug: roomId,
          spaceBlogId: blogId,
        },
      },
      update(cache) {
        cache.updateQuery(
          {
            query: GET_SPACE_BLOGS,
            variables: { input: { spaceId: space, roomSlug: roomId } },
          },
          (prevCache) => {
            if (!prevCache) return;
            cache.evict({ id: `SpaceBlog:${blogId}` });
            return {
              getAllSpaceBlogs: {
                ...prevCache.getAllSpaceBlogs,
                blogs: prevCache.getAllSpaceBlogs.blogs?.filter((blog) => {
                  return blog._id !== blogId;
                }),
              },
            };
          },
        );
      },
    });
  };

  return onDeleteBlog;
};

export default useDelete;
