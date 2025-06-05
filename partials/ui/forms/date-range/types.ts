export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export type PresetOption =
  | "current-week"
  | "last-7-days"
  | "current-month"
  | "last-3-months"
  | "custom";

export interface DateRangePickerProps {
  /** Current selected date range */
  value?: DateRange;
  /** Default value for uncontrolled component */
  defaultValue?: DateRange;
  /** Callback when date range changes */
  onChange?: (range: DateRange) => void;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Custom class name for root element */
  className?: string;
  inputClassName?: string;
  /** Whether the picker is disabled */
  disabled?: boolean;
  /** Whether to show quick selection options */
  showPresets?: boolean;
  /** Format for displaying selected dates */
  dateFormat?: string;
  /** Placeholder text when no date is selected */
  placeholder?: string;
  /** Whether the picker is open by default */
  initiallyOpen?: boolean;
}
