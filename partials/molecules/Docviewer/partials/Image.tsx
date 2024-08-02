import React from "react";

import styles from "../Viewer.module.scss";

const Image = ({ image }: { image: string }) => {
  return <img src={image} alt="" className={styles.modal__image} />;
};

export default Image;
