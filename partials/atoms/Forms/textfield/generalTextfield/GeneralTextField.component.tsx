import React, { ForwardedRef, ReactNode, forwardRef } from "react";
import { useFormContext } from "react-hook-form";
import styles from "./GeneralTextField.module.scss";

type ObjValidationTypeByNumber = {
  value: number;
  message: string;
};
type ObjValidationTypeByString = {
  value: string;
  message: string;
};
type InputValidationObjType = {
  required?: boolean | string;
  min?: number | ObjValidationTypeByNumber;
  max?: number | ObjValidationTypeByNumber;
  minLength?: number | ObjValidationTypeByNumber;
  maxLength?: number | ObjValidationTypeByNumber;
  pattern?: string | ObjValidationTypeByString;
  validate?: (value: any) => boolean | string;
  valueAsNumber?: boolean;
  valueAsDate?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

type InputComponentProps = React.ComponentPropsWithRef<"input"> & {
  inputWithIcon?: boolean;
  icon?: ReactNode | string;
  label?: string;
  validationObj?: InputValidationObjType;
  border?: "borderPrimary" | "borderSecondary";
};

function GeneralTextField(
  {
    type = "text",
    placeholder = "Add your text here",
    name = "",
    inputWithIcon = false,
    icon,
    label = "",
    validationObj = {},
    border = "borderSecondary",
    ...InputProps
  }: InputComponentProps,
  ref = null as ForwardedRef<HTMLInputElement>,
) {
  const formContext = useFormContext();
  let register: any = () => {};
  if (formContext && name) {
    register = formContext.register;
  }

  if (icon) {
    return (
      <>
        {label && <label className={styles.label}>{label}</label>}
        <div className={`${styles.inputWithIcon} ${styles[border]}`}>
          <input
            name={name}
            className={`${styles.input} `}
            type={type}
            placeholder={placeholder}
            ref={ref}
            {...register(name, validationObj)}
            {...InputProps}
          />
          {typeof icon === "string" ? (
            <img className={styles.icon} src={icon} alt="icon" />
          ) : (
            <div className={styles.icon}>{icon}</div>
          )}
          {formContext?.formState?.errors?.[name] && (
            <span className={styles.errorMessage}>
              {(formContext?.formState?.errors?.[name]
                ?.message as React.ReactNode) || "Required*"}
            </span>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {label && <label className={styles.label}>{label}</label>}
      <div style={{ position: "relative" }}>
        <input
          name={name}
          className={`${styles.input} ${styles[border]}`}
          type={type}
          placeholder={placeholder}
          ref={ref}
          {...register(name, validationObj)}
          {...InputProps}
        />
        {formContext?.formState?.errors?.[name] && (
          <span className={styles.errorMessage}>
            {(formContext?.formState?.errors?.[name]
              ?.message as React.ReactNode) || "Required*"}
          </span>
        )}
      </div>
    </>
  );
}

export default forwardRef(GeneralTextField);
