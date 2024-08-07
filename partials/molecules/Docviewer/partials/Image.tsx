import React from "react";

import styles from "../Viewer.module.scss";

const Image = ({ image, alt }: { image: string; alt: string }) => {
  return <img src={image} alt="dad" className={styles.image} />;
};

export default Image;
