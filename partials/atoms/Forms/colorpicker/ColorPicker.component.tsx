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
  const [picker, setPicker] = useState("#000");

  const {
    formState: { errors },
    register = () => {},
  } = useFormContext<any>();

  return (
    <fieldset className={`${className} ${styles.color}`}>
      <label htmlFor="color">
        <span>{label}</span>
        <input id="color" name="name" type="color" {...register(name || label)} />
      </label>
      <p>{picker}</p>
    </fieldset>
  );
};

export default ColorPicker;
