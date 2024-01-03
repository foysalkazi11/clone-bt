import React, { InputHTMLAttributes } from "react";

import styles from "./Textfield.module.scss";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Optional label for the text field. */
  label?: string;
}

const Textfield: React.FC<TextFieldProps> = (props) => {
  const { label, className, ...textfieldProps } = props;

  return (
    <div className={`${styles.field} ${className}`}>
      <input placeholder="" type="text" {...textfieldProps} />
      <label>{label}</label>
    </div>
  );
};

Textfield.defaultProps = {
  label: "Textfield Label",
};

export default Textfield;
