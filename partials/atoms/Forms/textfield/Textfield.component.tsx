import React, { forwardRef } from "react";
import styles from "./Textfield.module.scss";
import { useFormContext, FieldError } from "react-hook-form";
import { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Optional label for the text field. */
  label?: string;
  variant?: "primary" | "secondary";
  validationObj?: InputValidationObjType;
}

const Textfield = forwardRef<HTMLInputElement, TextFieldProps>((props, ref) => {
  const {
    name = "",
    label = "",
    className,
    variant = "primary",
    validationObj = {},
    ...textfieldProps
  } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  const error = formContext?.formState?.errors[name] as FieldError;

  return (
    <fieldset className={`${styles.field} ${className}`}>
      <input
        ref={ref}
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
});

Textfield.displayName = "Textfield";

export default Textfield;
