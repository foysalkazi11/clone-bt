"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { Fragment, PropsWithChildren, useState } from "react";

import styles from "./layout.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import routes from "routes";
import BlogList from "../(stream)/blogs/partials/listing/List.component";
import useNavigation from "hooks/useNavigation";
import usePanelNavigation from "hooks/usePanelNavigation";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { id } from "date-fns/locale";
import { useSpace } from "context/Space.context";

const BlogDetailsLayout = ({ children }: PropsWithChildren) => {
  const { id } = useSpace();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");

  const { data, loading } = useQuery(GET_SPACE_BLOGS, {
    variables: { spaceId: id },
  });

  const [show, setShow] = useState(false);

  return (
    <Fragment>
      <div
        style={{ width: show ? "calc(50% - 10rem)" : "100%" }}
        className={styles.container}
      >
        {children}
      </div>
      <Panel
        width="33%"
        always
        direction="right"
        open={show}
        onToggle={() => setShow(!show)}
      >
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
      </Panel>
    </Fragment>
  );
};

export default BlogDetailsLayout;
