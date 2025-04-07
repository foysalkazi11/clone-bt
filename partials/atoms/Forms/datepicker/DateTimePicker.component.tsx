import React, { SyntheticEvent, useEffect, useState } from "react";
import DatePicker, { ReactDatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useController, useFormContext } from "react-hook-form";

interface DateTimePicker {
  disabled?: boolean;
  label?: string;
  value: Date;
  onChange: (
    date: Date | null,
    event: SyntheticEvent<any, Event> | undefined,
  ) => void;
}

const DateTimePicker = (props: DateTimePicker) => {
  const { label, disabled, value, onChange } = props;
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    setSelectedDate(value);
  }, [value]);

  const handleChange = (
    date: Date | null,
    event?: SyntheticEvent<any, Event>,
  ) => {
    setSelectedDate(date);
    onChange?.(date, event);
  };
  return (
    <fieldset
      disabled={disabled}
      className="flex items-center border border-gray-300 rounded-md h-[46px] p-1 relative disabled:bg-gray-100"
    >
      <label
        className={`inline-block ${disabled ? "bg-gray-100" : "bg-white"} px-2 absolute left-4 translate-y-[-22px] text-xs text-gray-500`}
      >
        {label}
      </label>
      <div className="w-1/2 relative">
        <DatePicker
          fixedHeight
          disabled={disabled}
          onChange={handleChange}
          selected={selectedDate}
          popperProps={{
            strategy: "fixed",
          }}
          customInput={
            <input
              type="text"
              value={"hello"}
              className="w-full outline-none text-sm"
            />
          }
        />
      </div>
      <select
        disabled={disabled}
        className="w-1/2 text-sm outline-none appearance-none text-center h-full bg-transparent"
      >
        {TIME_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </fieldset>
  );
};

export default DateTimePicker;

const TIME_OPTIONS = [
  "12:00 AM",
  "12:30 AM",
  "1:00 AM",
  "1:30 AM",
  "2:00 AM",
  "2:30 AM",
  "3:00 AM",
  "3:30 AM",
  "4:00 AM",
  "4:30 AM",
  "5:00 AM",
  "5:30 AM",
  "6:00 AM",
  "6:30 AM",
  "7:00 AM",
  "7:30 AM",
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
  "10:30 PM",
  "11:00 PM",
  "11:30 PM",
];
