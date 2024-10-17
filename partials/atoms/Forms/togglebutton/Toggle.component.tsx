import React, { InputHTMLAttributes } from "react";
import styles from "./Togglebutton.module.scss";
import { useFormContext } from "react-hook-form";

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {
  name?: string;
  label?: string;
  variant?: "empty";
  className?: string;
  size?: number; // New prop for size
}

const Togglebutton = (props: ToggleProps) => {
  const {
    name,
    label,
    variant,
    className,
    required,
    size = 60,
    ...others
  } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  const switchStyle = {
    "--switch-width": `${size}px`,
    "--switch-height": `${size * 0.5667}px`,
    "--slider-size": `${size * 0.4333}px`,
    "--slider-margin": `${size * 0.0667}px`,
  } as React.CSSProperties;

  return (
    <label className={styles.switch} style={switchStyle}>
      <input type="checkbox" {...register(name)} {...others} />
      <span className={styles.slider}></span>
    </label>
  );
};

export default Togglebutton;
