"use client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useQuery } from "@apollo/client";
import { GET_SPACES_FOR_BLOG_HUB } from "@graphql/blog.graphql";
import { SpaceTypeForPublishedBlogEnum } from "@type/graphql";

const BlogHubRight = () => {
  const { data } = useQuery(GET_SPACES_FOR_BLOG_HUB, {
    variables: {
      input: {
        spaceTypes: [],
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Discovery">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <fieldset className={styles.filter}>
        <Textfield label="Search" />
        <div className={styles.filter__space}>
          <h5>Space</h5>
          <div className={styles.filter__type}>
            <h6>Type</h6>
            <Checkbox label="Work" />
            <Checkbox label="Community" />
            <Checkbox label="Event" />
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

const items = [
  { name: "Blending Academy", count: 8 },
  { name: "The Kitchen", count: 3 },
  { name: "Health and Healing", count: 12 },
  { name: "Kids that Blend", count: 21 },
  { name: "Blending Athlete", count: 6 },
  { name: "New Members", count: 12 },
];
