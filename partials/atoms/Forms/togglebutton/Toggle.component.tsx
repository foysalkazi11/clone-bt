import React from "react";
import styles from "./Togglebutton.module.scss";

const Togglebutton = () => {
  return (
    <label className={styles.switch}>
      <input type="checkbox" />
      <span className={styles.slider}></span>
    </label>
  );
};

export default Togglebutton;
