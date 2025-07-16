import React, { InputHTMLAttributes } from "react";
import styles from "./Button.module.scss";

export interface ButtonProps extends InputHTMLAttributes<HTMLButtonElement> {
  variant?: "text" | "contained" | "outlined";
  color?: "primary" | "secondary" | "tertiary" | "default";
  fullWidth?: boolean;
  width?: Size;
  align?: "center" | "left" | "right";
  children: React.ReactNode;
  butSize?: "lg" | "md" | "sm" | "";
}

const Button: React.FC<ButtonProps> = (props) => {
  let {
    variant = "contained",
    color = "primary",
    width,
    fullWidth,
    className = "",
    children,
    type,
    disabled,
    align,
    butSize = "",
    ...buttonProps
  } = props;

  let variantClass: string;
  switch (variant) {
    case "contained":
      variantClass = "";
      break;
    case "outlined":
      variantClass = "-outline";
      break;
    case "text":
      variantClass = "-text";
      break;
    default:
      variantClass = "";
      break;
  }
  return (
    <button
      className={`${styles[`btn${variantClass}-${color}`]} ${
        fullWidth ? styles.fullWidth : ""
      } ${disabled ? styles.disabled : ""} ${className ? className : ""} ${styles[butSize]}`}
      {...buttonProps}
      style={{ width, textAlign: align, ...buttonProps.style }}
    >
      {children}
    </button>
  );
};

// Button.defaultProps = {
//   variant: "contained",
//   color: "primary",
//   className: "",
// };

export default Button;

export const ButtonGroup = ({ children }: { children: React.ReactNode }) => (
  <div className={styles["btn-group"]}>{children}</div>
);

export const ButtonTabs = ({ children }: { children: React.ReactNode }) => (
  <div className={styles["btn-tabs"]}>{children}</div>
);
