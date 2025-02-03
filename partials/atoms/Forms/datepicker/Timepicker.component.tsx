import React from "react";
import DatePicker from "react-datepicker";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/pro-regular-svg-icons";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./Timepicker.module.scss";

const CustomInput = React.forwardRef(({ value, onClick }: any, ref: any) => (
  <div
    className={styles["datepicker-field__custom-input"]}
    onClick={onClick}
    ref={ref}
  >
    <input
      readOnly
      value={value}
      className={styles["datepicker-field__input"]}
    />
    <span className={styles["datepicker-field__icon"]}>
      <FontAwesomeIcon icon={faClock} />
    </span>
  </div>
));

CustomInput.displayName = "CustomInput";

interface DatePickerFieldProps {
  label: string;
  selectedTime: Date;
  onChange: (date: Date) => void;
  id: string;
}
const Timepicker = ({
  label,
  selectedTime,
  onChange,
  id,
}: DatePickerFieldProps) => {
  return (
    <div className={styles["datepicker-field"]}>
      <label htmlFor={id} className={styles["datepicker-field__label"]}>
        {label}
      </label>
      <DatePicker
        id={id}
        selected={selectedTime}
        onChange={onChange}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={15}
        timeCaption="Time"
        dateFormat="h:mm aa"
        customInput={<CustomInput />}
      />
    </div>
  );
};

export default Timepicker;
