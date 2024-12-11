"use client";
import BlogDetails from "@atomic/pages/blog/details/page";
interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}
const BlogDetailsPage = (props: BlogDetailsProps) => {
  return <BlogDetails params={props.params} />;
};

export default BlogDetailsPage;
