import Markup from "@atomic/pages/blog/details/partials/Markup.partial";
import { GET_BLOG } from "@graphql/blog.graphql";
import { getClient } from "library/apollo/server";
import React from "react";

interface BlogProps {
  searchParams: Promise<{ id: string; tenant: string }>;
}
const Blog = async ({ searchParams }: BlogProps) => {
  const resolved = await searchParams;
  const client = await getClient();
  const { data } = await client.query({
    query: GET_BLOG,
    variables: {
      input: {
        spaceId: "home",
        spaceBlogId: "",
        spaceBlogObjectId: resolved.id,
      },
    },
    context: {
      headers: {
        tenant_id: resolved.tenant,
      },
    },
  });
  return <Markup blog={data?.getASpaceBlogById} />;
};

export default Blog;
