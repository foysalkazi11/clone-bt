import { useQuery } from "@apollo/client";
import { GET_BLOG } from "@graphql/blog.graphql";

const useGetBlogDetails = (space: string, blogId: string) => {
  const state = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
  });

  return state;
};

export default useGetBlogDetails;
