"use client";
import BlogEditor from "@atomic/pages/blog/edit/page";
interface BlogDetailsProps {
  params: {
    blogId: string;
    actionType: "edit" | "create";
  } & Params;
}

const BlogEditorPage = (props: BlogDetailsProps) => {
  return <BlogEditor params={props.params} />;
};

export default BlogEditorPage;
