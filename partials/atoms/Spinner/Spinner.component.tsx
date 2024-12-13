import React, { CSSProperties } from "react";
import styles from "./Spinner.module.scss";

interface SpinnerProps {
  size?: number;
  dense?: string;
  stroke?: CSSProperties["stroke"];
  variant?: "primary" | "secondary" | "red" | "orange" | "white" | "gray";
  className?: string;
}

const Spinner = (props: SpinnerProps) => {
  const { size = 30, dense = "6", variant = "white", className } = props;
  const combinedClassName = [styles.spinner, styles[variant], className].join(
    " ",
  );

  return (
    <svg
      className={combinedClassName}
      width={size}
      height={size}
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className={styles.path}
        fill="none"
        strokeWidth={dense}
        strokeLinecap="round"
        cx="33"
        cy="33"
        r="30"
      ></circle>
    </svg>
  );
};

export default Spinner;
