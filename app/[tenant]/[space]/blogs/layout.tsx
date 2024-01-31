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
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";

const BlogsLayout = ({ children }: { children: React.ReactNode }) => {
  const { id } = useSpace();
  const { data } = useQuery(GET_SPACE_BLOGS, { variables: { spaceId: id } });
  const params = useParams<{ tenant: string; blogId: string }>();
  console.log(params);

  return (
    <SpaceWrapper>
      {params.blogId && children}
      <Fragment>
        <Actionbar title="Blogs">
          <Link href={`/${params.tenant}/${id}/blogs/blog/create`}>
            <Icon icon={faPlus} />
          </Link>
        </Actionbar>
        <BlogList blogs={data?.getAllSpaceBlogs ?? []} />
      </Fragment>
    </SpaceWrapper>
  );
};

export default BlogsLayout;
