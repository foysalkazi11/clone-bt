import React, { InputHTMLAttributes } from "react";

import styles from "./Textfield.module.scss";
import { FieldError, useFormContext } from "react-hook-form";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Optional label for the text field. */
  label?: string;
  variant?: "primary" | "secondary";
  validationObj?: InputValidationObjType;
}

const Textfield: React.FC<TextFieldProps> = (props) => {
  const {
    name = "",
    label = "",
    className,
    variant = "primary",
    validationObj = {},
    ...textfieldProps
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

  const error = formContext?.formState?.errors[name] as FieldError;

  return (
    <fieldset className={`${styles.field} ${className}`}>
      <input
        placeholder=""
        type="text"
        {...textfieldProps}
        {...register(name || label)}
        className={`${styles.field__input} ${styles[`field__input__${variant}`]}`}
      />
      {label && <label>{label}</label>}

      {error && (
        <p className={`${styles.field__errorMessage}`}>{error?.message}</p>
      )}
    </fieldset>
  );
};

export default Textfield;
