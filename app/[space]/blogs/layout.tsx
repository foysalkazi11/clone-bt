"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import BlogList from "./partials/listing/List.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";

import { useParams } from "next/navigation";

const BlogsLayout = ({ children }: { children: React.ReactNode }) => {
  const blogs = [];
  const { id } = useSpace();
  const params = useParams<{ blogId: string }>();
  return (
    <SpaceWrapper>
      {params.blogId && children}
      <Fragment>
        <Actionbar title="Blogs">
          <Link href={`/${id}/blogs/blog/create`}>
            <Icon icon={faPlus} />
          </Link>
        </Actionbar>
        <BlogList blogs={blogs} />
      </Fragment>
    </SpaceWrapper>
  );
};

export default BlogsLayout;
