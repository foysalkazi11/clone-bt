"use client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useQuery } from "@apollo/client";
import { GET_SPACES_FOR_BLOG_HUB } from "@graphql/blog.graphql";
import { SpaceTypeForPublishedBlogEnum } from "@type/graphql";

const BlogHubRight = () => {
  const [spaceTypes, setSpaceTypes] = useState<SpaceTypeForPublishedBlogEnum[]>(
    [],
  );

  const { data } = useQuery(GET_SPACES_FOR_BLOG_HUB, {
    variables: {
      input: {
        spaceTypes,
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Discovery">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <fieldset className={styles.filter}>
        <div className={styles.filter__space}>
          <h5>Space</h5>
          <div className={styles.filter__type}>
            <h6>Type</h6>
            {TYPES.map((type) => (
              <Checkbox
                key={type}
                className="capitalize"
                label={type.toLowerCase()}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSpaceTypes([...spaceTypes, type]);
                  } else {
                    setSpaceTypes(spaceTypes.filter((t) => t !== type));
                  }
                }}
              />
            ))}
          </div>
          <ul className={styles["list"]}>
            {data?.getSpacesWithPublishedBlogs?.map((item, index) => (
              <li key={index} className={styles["list__item"]}>
                <span className={styles["list__name"]}>{item.name}</span>
                <span className={styles["list__count"]}>{item.blogsCount}</span>
              </li>
            ))}
          </ul>
        </div>
      </fieldset>
    </Fragment>
  );
};

export default BlogHubRight;

const TYPES = [
  SpaceTypeForPublishedBlogEnum.Work,
  SpaceTypeForPublishedBlogEnum.Community,
  SpaceTypeForPublishedBlogEnum.Event,
];
