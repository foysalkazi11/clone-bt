"use client";
import React, { Fragment } from "react";
import BlogList from "./partials/listing/List.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import { useSpace } from "context/Space.context";

import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import usePanelNavigation from "hooks/usePanelNavigation";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { useRoom } from "context/Room.context";

const BlogsPage = () => {
  const { id } = useSpace();
  const { slug: roomId } = useRoom();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");

  const { data, loading } = useQuery(GET_SPACE_BLOGS, {
    variables: { spaceId: id, roomId },
  });

  return (
    <Fragment>
      <Actionbar title="Blogs">
        <Link
          href={navigation.toSpace({
            page: routes.library.blogs,
            extension: ["blog/create"],
          })}
        >
          <IconButton
            variant="outline"
            icon={faPlus}
            onClick={() =>
              navigate(
                navigation.toSpace({
                  page: routes.library.blogs,
                  extension: ["blog/create"],
                }),
              )
            }
          />
        </Link>
      </Actionbar>
      <BlogList loading={loading} blogs={data?.getAllSpaceBlogs ?? []} />
    </Fragment>
  );
};

export default BlogsPage;
