declare module "react-datepicker" {
  import { Component } from "react";

  export interface ReactDatePickerProps {
    // selected?: Date | null;
    // onChange?: (date: Date | null) => void;
    // // Add other props as needed
    // fixedHeight?: boolean; // Include fixedHeight if you're using it
    [key: string]: any;
  }

  export default class DatePicker extends Component<ReactDatePickerProps> {}
}
