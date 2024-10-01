import styles from "../Message.module.scss";

const getBtnClass = (isActive?: boolean, customClass?: string) => {
  return `${styles.toolbar__btn} ${isActive ? styles["toolbar__btn--active"] : ""} ${customClass || ""}`;
};

export default getBtnClass;
