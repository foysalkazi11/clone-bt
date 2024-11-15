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
    radioButtonsContainerStyle = {},
    ...InputProps
  } = props;

  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }
  // console.log({ register: typeof register === "function" });
  const isRegistered = typeof register === "function";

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
              let extraProps: React.ComponentPropsWithRef<"input"> = // don't change it .It's need for select by default one. if Registered input then it work for by "name". if not then work by "checked" property
                isRegistered
                  ? {
                      ...register(name),
                    }
                  : {
                      checked: value === selected,
                    };

              return (
                <label
                  key={value}
                  htmlFor={id}
                  className={`${styles.custom_radio}`}
                >
                  <input
                    type="radio"
                    id={id}
                    name={name}
                    value={value}
                    checked={selected === value}
                    {...InputProps}
                    {...extraProps}
                  />
                  <div className={styles.custom_radio_content}>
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
