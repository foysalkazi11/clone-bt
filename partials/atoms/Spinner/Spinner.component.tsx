import React, { CSSProperties } from "react";
import styles from "./Spinner.module.scss";

interface SpinnerProps {
  size?: Size;
  dense?: string;
  stroke?: CSSProperties["stroke"];
  className?: string;
}
const Spinner = (props: SpinnerProps) => {
  const { size = 30, dense = "6", stroke = "white", className } = props;
  return (
    <svg
      className={[styles.spinner, className].join(" ")}
      width={size}
      height={size}
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className={styles.path}
        fill="none"
        stroke={stroke}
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
