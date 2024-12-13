import React from "react";
import styles from "./Switchmenu.module.scss";

const Switchmenu = () => {
  return (
    <label className={styles.switch}>
      <input className={styles.switch__trigger} value="1" id="color_mode" name="color_mode" type="checkbox" />
      <label className={styles.switch__label} data-off="Members" data-on="Users" htmlFor="color_mode"></label>
    </label>
  );
};

export default Switchmenu;
