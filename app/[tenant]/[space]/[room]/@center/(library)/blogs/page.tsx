"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageEdit } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV } from "@fortawesome/pro-solid-svg-icons";
import {
  faNewspaper,
  faTableCellsLarge,
} from "@fortawesome/pro-light-svg-icons";

const BlogHub = () => {
  const [activeTab, setActiveTab] = useState<"news" | "cards">("news");
  return (
    <Fragment>
      <header className={styles.header}>
        <h2>
          <Icon icon={faMessageEdit} color="primary" />
          Blogs
        </h2>
        <div className={styles.tab}>
          <button className={activeTab === "news" ? styles.active : ""}>
            <Icon icon={faNewspaper} size={20} />
            News
          </button>
          <button className={activeTab === "cards" ? "active" : ""}>
            <Icon icon={faTableCellsLarge} size={20} />
            Cards
          </button>
        </div>
        <IconButton icon={faEllipsisV} variant="outline" />
      </header>
      <NewsHub />
    </Fragment>
  );
};

const NewsHub = () => {
  return (
    <div className={styles.hub}>
      <section>
        <h3>Featured</h3>
      </section>
      <section>
        <h3>Popular</h3>
        <ul>
          {new Array(4).fill(1).map((_, i) => (
            <li key={i}>Blog {i + 1}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Latest</h3>
        <ul>
          {new Array(3).fill(1).map((_, i) => (
            <li key={i}>Blog {i + 1}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default BlogHub;
