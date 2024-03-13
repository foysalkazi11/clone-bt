import React from "react";
import styles from "./Spinner.module.scss";

interface SpinnerProps {
  color?: string;
  size?: Size;
  dense?: string;
}
const Spinner = (props: SpinnerProps) => {
  const { color = "white", size = 30, dense = "6" } = props;
  return (
    <svg className={styles.spinner} width={size} height={size} viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
      <circle
        className={styles.path}
        fill="none"
        stroke-width={dense}
        stroke-linecap="round"
        cx="33"
        cy="33"
        r="30"
      ></circle>
    </svg>
  );
};

export default Spinner;
