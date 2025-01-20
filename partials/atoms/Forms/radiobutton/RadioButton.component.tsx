import React, { CSSProperties, InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import styles from "./RadioButton.module.scss";

interface RadioButtonProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name?: string;
  options: Option[] | string[];
  required?: boolean;
  errorText?: string;
  selected?: string;
  className?: string;
  style?: CSSProperties;
  checkedValue?: string;
  radioButtonsContainerStyle?: React.CSSProperties;
}

const RadioButton = (props: RadioButtonProps) => {
  const {
    label,
    options,
    required,
    name,
    className,
    selected,
    disabled,
    radioButtonsContainerStyle = {},
    ...InputProps
  } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  const isObj = options.length > 0 && typeof options[0] === "object";

  return (
    <div className={`${styles.field} ${className}`}>
      {label && <h5>{label}</h5>}
      <div
        className={styles.radioButtonContainer}
        style={radioButtonsContainerStyle}
      >
        {options.length
          ? options.map((option, index) => {
              const id = isObj ? (option as Option).id : (option as string);
              const value = isObj
                ? (option as Option).value
                : (option as string);

              return (
                <label
                  key={value}
                  htmlFor={id}
                  className={`${styles.custom_radio} ${disabled ? styles.disabled : ""}`}
                >
                  <input
                    type="radio"
                    id={id}
                    name={name}
                    value={value}
                    checked={value === selected}
                    disabled={disabled}
                    {...InputProps}
                    {...register(name)}
                  />
                  <div
                    className={`${styles.custom_radio_content}  ${disabled ? styles.disabled : ""}`}
                  >
                    <h5>{id}</h5>
                  </div>
                </label>
              );
            })
          : null}
      </div>
    </div>
  );
};

export default RadioButton;
