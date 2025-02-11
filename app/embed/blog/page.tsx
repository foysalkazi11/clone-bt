import Markup from "@atomic/pages/blog/details/partials/Markup.partial";
import { GET_BLOG } from "@graphql/blog.graphql";
import { getClient } from "library/apollo/server";
import React from "react";

interface BlogProps {
  searchParams: { id: string; tenant: string };
}
const Blog = async ({ searchParams }: BlogProps) => {
  const client = getClient();
  const { data } = await client.query({
    query: GET_BLOG,
    variables: {
      input: {
        spaceId: "home",
        spaceBlogId: "",
        spaceBlogObjectId: searchParams.id,
      },
    },
    context: {
      headers: {
        tenant_id: searchParams.tenant,
      },
    },
  });
  return <Markup blog={data?.getASpaceBlogById} />;
};

export default Blog;
