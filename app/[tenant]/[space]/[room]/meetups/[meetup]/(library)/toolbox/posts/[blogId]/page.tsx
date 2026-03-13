import BlogComments from "app/[tenant]/[space]/[room]/toolbox/posts/[blogId]/page";
import React from "react";

const BlogDetailsPage = (props: AppPageProps) => {
  return <BlogComments {...props} />;
};

export default BlogDetailsPage;
