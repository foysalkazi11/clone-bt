"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import BlogList from "./partials/listing/List.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faMessagePen, faPlus } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "context/Space.context";

import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import usePanelNavigation from "hooks/usePanelNavigation";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import styles from "./layout.module.scss";

const BlogsLayout = ({ children }: { children: React.ReactNode }) => {
  const { id } = useSpace();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");
  const params = useParams<{ tenant: string; blogId: string }>();

  const { data, loading } = useQuery(GET_SPACE_BLOGS, {
    variables: { spaceId: id },
  });

  const centerText = (
    <div
      // onClick={() => router.push(`${blogRoute}/edit`)}
      className={styles.textContainer}
    >
      <IconButton
        iconColor="#fe5d1f"
        iconSize={21}
        icon={faMessagePen}
        size={21}
      />
      <p className={styles.textContainer__text}>Blogs</p>
    </div>
  );

  return (
    <SpaceWrapper>
      {params.blogId && children}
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
    </SpaceWrapper>
  );
};

export default BlogsLayout;
