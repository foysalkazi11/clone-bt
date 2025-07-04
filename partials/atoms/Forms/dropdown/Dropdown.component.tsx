import React, { InputHTMLAttributes } from "react";

import styles from "./Dropdown.module.scss";
import { useFormContext } from "react-hook-form";

interface DropdownProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
  showPlaceholderLabel?: boolean;
}

const Dropdown = (props: DropdownProps) => {
  const {
    label,
    className,
    options = [],
    name,
    placeholder,
    showPlaceholderLabel = true,
    ...dropdownProps
  } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  return (
    <div className={`${styles.field} ${className}`}>
      <select placeholder="" {...dropdownProps} {...register(name)}>
        {(showPlaceholderLabel || placeholder) && (
          <option value="" disabled>
            {placeholder || label}
          </option>
        )}

        {options.map((option) => (
          <option value={option?.value} key={option.id}>
            {option?.id}
          </option>
        ))}
      </select>
      {label && <label>{label}</label>}
      {!dropdownProps.multiple && ( // Conditionally render the custom icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
          className={styles.field__customIcon}
        >
          <path d="M241 369c-9.4 9.4-24.6 9.4-33.9 0L47 209c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l143 143L367 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9L241 369z" />
        </svg>
      )}
    </div>
  );
};

export default Dropdown;
