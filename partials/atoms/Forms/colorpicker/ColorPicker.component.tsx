import React, { useState } from "react";

import styles from "./ColorPicker.module.scss";
import { FieldError, useFormContext } from "react-hook-form";

interface ColorPickerProps {
  name: string;
  label?: string;
  className?: string;
}
const ColorPicker = (props: ColorPickerProps) => {
  const { label = "Label", className, name } = props;

  const {
    watch,
    formState,
    setValue,
    register = () => {},
  } = useFormContext<any>();

  return (
    <fieldset className={`${className} ${styles.color}`}>
      <label htmlFor="color">
        <span>{label}</span>
        <input
          id="color"
          name="name"
          className={styles.color__picker}
          type="color"
          {...register(name || label)}
        />
      </label>
      <input
        type="text"
        className={styles.color__input}
        value={watch(name)}
        onChange={(e) => setValue(name, e.target.value)}
      />
    </fieldset>
  );
};

export default ColorPicker;
