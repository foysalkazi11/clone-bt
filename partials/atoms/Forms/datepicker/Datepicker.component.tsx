import { faCalendar } from "@fortawesome/pro-regular-svg-icons";
import { format, isToday, isTomorrow, isYesterday } from "date-fns";
import React, { SyntheticEvent, useMemo } from "react";
import DatePicker, { ReactDatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import styles from "./Datepicker.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Textfield from "../textfield/Textfield.component";
import getIntDate from "utils/date/getIntDate";
import { useController, useFormContext } from "react-hook-form";

interface DateControlProps {
  active?: boolean;
  value?: string | Date;
  onClick?: () => void;
}
const DateControl = (props: DateControlProps) => {
  const { active, value, onClick } = props;
  const label = useMemo(() => {
    const date = typeof value === "string" ? getIntDate(value, "/") : value;
    if (!date) return "";
    if (isToday(date)) return "Today";
    else if (isYesterday(date)) return "Yesterday";
    else if (isTomorrow(date)) return "Tomorrow";
    else return format(date, "MMMM do, yyyy");
  }, [value]);

  return (
    <div className={styles.date} onClick={onClick}>
      <Textfield required value={label} disabled />
      <Icon
        icon={faCalendar}
        size={"1.2500rem"}
        className={styles.date__icon}
        color={active ? "primary" : "var(--foreground)"}
      />
    </div>
  );
};
DateControl.displayName = "DateControl";

interface DatefieldProps extends Partial<ReactDatePickerProps> {
  fluid?: boolean;
  minimum?: string | Date;
  maximum?: string | Date;
  active?: boolean;
  onChange?: (
    date: Date | null,
    event: SyntheticEvent<any, Event> | undefined,
  ) => void;
  name?: string;
}

const Datefield = (props: DatefieldProps) => {
  const {
    minimum,
    name = "Datepicker",
    maximum,
    fluid,
    active,
    ...datePickerProps
  } = props;

  const { control } = useFormContext();
  const { field } = useController({ name, control });

  return (
    <DatePicker
      {...datePickerProps}
      fixedHeight
      onChange={field.onChange}
      selected={field.value}
      customInput={<DateControl active={active} />}
    />
  );
};

export default Datefield;
