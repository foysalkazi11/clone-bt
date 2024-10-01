import React, { InputHTMLAttributes } from "react";
import styles from "./Togglebutton.module.scss";
import { useFormContext } from "react-hook-form";

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {
  name?: string;
  label?: string;
  variant?: "empty";
  className?: string;
}

const Togglebutton = (props: ToggleProps) => {
  const { name, label, variant, className, required, ...others } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  return (
    <label className={styles.switch}>
      <input type="checkbox" {...register(name)} {...others} />
      <span className={styles.slider}></span>
    </label>
  );
};

export default Togglebutton;
