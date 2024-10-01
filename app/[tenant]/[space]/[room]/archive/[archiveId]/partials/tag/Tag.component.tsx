import React from "react";
import styles from "./Tag.module.scss";

type TagProps = {
  id?: string;
  text: string;
};
function Tag({ text }: TagProps) {
  return (
    <div className={styles.tag}>
      <span className={styles.tag__text}>{text}</span>
    </div>
  );
}

export default Tag;
