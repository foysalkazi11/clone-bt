"use client";
import React, { use } from "react";
import { useRouter } from "next/navigation";
// import BlogEditor from "@atomic/pages/blog/edit/page";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

interface BlogDetailsProps {
  params: Promise<{ blogId: string; actionType: "edit" | "create" } & Params>;
}

const BlogEditorPage = (props: BlogDetailsProps) => {
  const router = useRouter();
  use(props.params);

  return (
    <>
      <Actionbar onCustomBack={() => router.back()} title="Blog Editor" />
      {/* <BlogEditor params={props.params} /> */}
    </>
  );
};

export default BlogEditorPage;
