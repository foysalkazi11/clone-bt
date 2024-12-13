import React, { InputHTMLAttributes, useState } from "react";

import styles from "./Combobox.module.scss";
import { useFormContext } from "react-hook-form";

//@ts-ignore
interface ComboboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  className?: string;
  options: any[];
  show?: boolean;
  children: (option: any) => React.ReactNode;
}

const Combobox: React.FC<ComboboxProps> = (props) => {
  const {
    label,
    className,
    options,
    show,
    children,
    name = "",
    ...inputProps
  } = props;

  // const {
  //   formState: { errors },
  //   register = () => {},
  // } = useFormContext<any>();
  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }
  return (
    <div className={`${className || ""} ${styles.combobox}`}>
      <fieldset className={styles.field}>
        <input
          placeholder=""
          type="text"
          {...inputProps}
          {...register(name || "")}
        />
        <label>{label}</label>
      </fieldset>
      {show ? (
        <ul className={styles.options}>
          {options.map((option) => children(option))}
        </ul>
      ) : null}
    </div>
  );
};

export default Combobox;
