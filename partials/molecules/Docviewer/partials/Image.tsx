import React from "react";

import styles from "../Viewer.module.scss";
import { ContentFragment } from "@type/graphql";

const Image = (content: ContentFragment) => {
  const { url, name } = content;
  return <img src={url} alt={name} className={styles.image} />;
};

export default Image;
