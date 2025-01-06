import React, { InputHTMLAttributes } from "react";

import styles from "./Textarea.module.scss";
import { FieldError, useFormContext } from "react-hook-form";

interface TextareaProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

/**
 * A React functional component that renders a textarea input field with a label.
 *
 * @param {TextareaProps} props - The props that are passed to the component.
 * @param {string} props.label - The label to be displayed above the textarea.
 * @param {string} props.className - The additional CSS class name for the component.
 * @param {TextareaHTMLAttributes<HTMLTextAreaElement>} textareaProps - The additional props to be passed to the textarea element.
 * @return {ReactElement} The rendered textarea component.
 */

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
