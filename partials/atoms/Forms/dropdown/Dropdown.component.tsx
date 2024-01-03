import React, { InputHTMLAttributes } from "react";

import styles from "./Dropdown.module.scss";

interface DropdownProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

const Dropdown = (props: DropdownProps) => {
  const { label, className, ...dropdownProps } = props;

  return (
    <div className={`${styles.field} ${className}`}>
      <select placeholder="" {...dropdownProps}>
        <option value="">{label}</option>
        <option value="Short Textfield">Short Textfield</option>
        <option value="Long Textfield">Long Textfield</option>
        <option value="Dropdown">Dropdown</option>
      </select>
      <label>{label}</label>
    </div>
  );
};

export default Dropdown;
