import React, { InputHTMLAttributes } from "react";

import styles from "./Dropdown.module.scss";
import { useFormContext } from "react-hook-form";

const defaultOptions = [
  { id: "Short Textfield", value: "Short Textfield" },
  { id: "Long Textfield", value: "Long Textfield" },
  { id: "Dropdown", value: "Dropdown" },
];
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
    showPlaceholderLabel = true,
    ...dropdownProps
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
    <div className={`${styles.field} ${className}`}>
      <select placeholder="" {...dropdownProps} {...register(name)}>
        {showPlaceholderLabel && <option value="">{label}</option>}

        {options.map((option) => (
          <option value={option?.value} key={option.id}>
            {option?.id}
          </option>
        ))}
      </select>
      <label>{label}</label>
    </div>
  );
};

export default Dropdown;
