import React, { InputHTMLAttributes } from "react";

import styles from "./Textarea.module.scss";
import { FieldError, useFormContext } from "react-hook-form";

interface TextareaProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea: React.FC<TextareaProps> = (props) => {
  const { name = "", label = "", className, ...textareaProps } = props;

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
    <div className={`${styles.field} ${className}`}>
      <textarea placeholder="" {...textareaProps} {...register(name || "")} />
      {label && <label>{label}</label>}

      {error && <p className={`${styles.field__error}`}>{error?.message}</p>}
    </div>
  );
};

export default Textarea;
