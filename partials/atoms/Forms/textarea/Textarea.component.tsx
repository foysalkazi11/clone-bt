import React, { InputHTMLAttributes } from "react";

import styles from "./Textarea.module.scss";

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
  const { label, className, ...textareaProps } = props;
  return (
    <div className={`${styles.field} ${className}`}>
      <textarea placeholder="" {...textareaProps} />
      <label>{label}</label>
    </div>
  );
};

export default Textarea;
