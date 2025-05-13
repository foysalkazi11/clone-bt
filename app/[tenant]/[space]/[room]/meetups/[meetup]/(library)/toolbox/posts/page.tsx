import React from "react";
import BlogHubRight from "app/[tenant]/[space]/[room]/toolbox/posts/page";

const BlogIndexPage = (props: PageProps) => {
  return <BlogHubRight params={props.params} />;
};

export default BlogIndexPage;
