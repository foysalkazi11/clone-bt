import React from "react";
import BlogHubRight from "app/[tenant]/[space]/[room]/toolbox/posts/page";

const BlogIndexPage = (props: AppPageProps) => {
  return <BlogHubRight params={Promise.resolve(props.params ?? {} as Params)} />;
};

export default BlogIndexPage;
