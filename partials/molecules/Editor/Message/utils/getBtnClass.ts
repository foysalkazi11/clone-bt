import styles from "../Message.module.scss";

const getBtnClass = (
  isActive?: boolean,
  customClass?: string,
  disabled?: boolean,
) => {
  return `${styles.toolbar__btn} ${isActive ? styles["toolbar__btn--active"] : ""} ${customClass || ""} ${disabled ? "opacity-80 cursor-not-allowed" : ""}`;
};

export default getBtnClass;
