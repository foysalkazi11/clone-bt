import React from "react";
import styles from "./Picked.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faMagnifyingGlass } from "@fortawesome/pro-light-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faEyes } from "@fortawesome/pro-regular-svg-icons";

const Picked = () => {
  return (
    <div className={styles.pickedContainer}>
      <div className="d-flex ai-center jc-center gap-10 mb-20">
        <IconButton icon={faEyes} color="primary" variant="secondary" />
        <h2 className={styles.pickedContainer__pickedTitle}>Picked</h2>
      </div>

      <ul className={styles.pickedContainer__participantsContainer}>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
        <li className={styles.pickedContainer__participantsContainer__item}>
          <Avatar src={""} size={120} />
        </li>
      </ul>
    </div>
  );
};

export default Picked;
