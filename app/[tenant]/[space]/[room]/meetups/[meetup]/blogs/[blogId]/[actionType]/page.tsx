"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

const BlogEditorPage = () => {
  const router = useRouter();

  return (
    <>
      <Actionbar onCustomBack={() => router.back()} title="Blog Editor" />
      {/* <BlogEditor /> */}
    </>
  );
};

export default BlogEditorPage;
