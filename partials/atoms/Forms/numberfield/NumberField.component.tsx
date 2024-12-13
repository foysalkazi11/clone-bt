import React, { Fragment, useRef, useEffect, useState } from "react";
import styles from "./NumberField.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCaretDown, faCaretUp } from "@fortawesome/pro-light-svg-icons";
import { FieldError, useFormContext } from "react-hook-form";

interface NumberFieldProps {
  name?: string;
  label?: string;
  className?: string;
}

const NumberField = (props: NumberFieldProps) => {
  let { name = "", label, className } = props;

  const {
    formState: { errors },
    getValues,
    setValue,
    register = () => {},
  } = useFormContext<any>();

  const countHandler = (task: "increment" | "decrement") => {
    const value = getValues(name);
    if (task === "increment") {
      setValue(name, Number(value) + 1);
    } else if (task === "decrement" && value > 0) {
      setValue(name, Number(value) - 1);
    }
  };

  const error = errors[name] as FieldError;

  return (
    <Fragment>
      {label && <label className={styles.label}>{label}</label>}
      <div className={`${styles.numberField} ${className || ""}`}>
        <div className={styles.numberField__options}>
          <input className={styles.text} type="text" {...register(name || "")} />
          <div className={styles.arrow}>
            <div className={styles.arrow_div}>
              <button aria-label="Increment" onClick={() => countHandler("increment")}>
                <Icon icon={faCaretUp} size={18} />
              </button>
              <button aria-label="Decrement" onClick={() => countHandler("decrement")}>
                <Icon icon={faCaretDown} size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <p>{error?.message}</p>
    </Fragment>
  );
};

NumberField.defaultProps = {
  value: 0,
  minValue: 0,
};
export default NumberField;
