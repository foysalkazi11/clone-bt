/**
 * Date utility functions for the DateRangePicker component
 */

// Gets all days in a month
export const getDaysInMonth = (year: number, month: number): Date[] => {
  const date = new Date(year, month, 1);
  const days: Date[] = [];

  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }

  return days;
};

// Gets days from previous month to fill first week
export const getPreviousMonthDays = (year: number, month: number): Date[] => {
  const firstDay = new Date(year, month, 1);
  const dayOfWeek = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.

  if (dayOfWeek === 0) return []; // Sunday, no previous days needed

  const previousMonth = month === 0 ? 11 : month - 1;
  const previousYear = month === 0 ? year - 1 : year;
  const daysInPreviousMonth = new Date(
    previousYear,
    previousMonth + 1,
    0,
  ).getDate();

  const days: Date[] = [];
  const start = daysInPreviousMonth - dayOfWeek + 1;

  for (let i = start; i <= daysInPreviousMonth; i++) {
    days.push(new Date(previousYear, previousMonth, i));
  }

  return days;
};

// Gets days from next month to fill last week
export const getNextMonthDays = (year: number, month: number): Date[] => {
  const lastDay = new Date(year, month + 1, 0);
  const dayOfWeek = lastDay.getDay(); // 0 = Sunday, 6 = Saturday

  if (dayOfWeek === 6) return []; // Saturday, no next days needed

  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  const days: Date[] = [];
  const requiredDays = 6 - dayOfWeek;

  for (let i = 1; i <= requiredDays; i++) {
    days.push(new Date(nextYear, nextMonth, i));
  }

  return days;
};

// Checks if two dates are the same day
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

// Checks if a date is between two other dates (inclusive)
export const isDateInRange = (
  date: Date,
  startDate: Date,
  endDate: Date,
): boolean => {
  const time = date.getTime();
  return time >= startDate.getTime() && time <= endDate.getTime();
};

// Returns a date representing today with time set to 00:00:00
export const getTodayStart = (): Date => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

// Format a date as a string
export const formatDate = (
  date: Date,
  format: string = "MM/dd/yyyy",
): string => {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();

  return format
    .replace("dd", day)
    .replace("MM", month)
    .replace("yyyy", year.toString())
    .replace("yy", year.toString().slice(-2));
};

// Get start of current week (Sunday)
export const getStartOfCurrentWeek = (): Date => {
  const today = new Date();
  const day = today.getDay(); // 0 = Sunday
  const diff = today.getDate() - day;
  const startOfWeek = new Date(today);
  startOfWeek.setDate(diff);
  startOfWeek.setHours(0, 0, 0, 0);
  return startOfWeek;
};

// Get end of current week (Saturday)
export const getEndOfCurrentWeek = (): Date => {
  const startOfWeek = getStartOfCurrentWeek();
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  return endOfWeek;
};

// Get start of current month
export const getStartOfCurrentMonth = (): Date => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), 1);
};

// Get end of current month
export const getEndOfCurrentMonth = (): Date => {
  const today = new Date();
  return new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
    23,
    59,
    59,
    999,
  );
};

// Get date from n days ago
export const getDaysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(0, 0, 0, 0);
  return date;
};

// Get date from n months ago
export const getMonthsAgo = (months: number): Date => {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date;
};

// Get a preset date range
export const getPresetRange = (
  preset: string,
): { startDate: Date; endDate: Date } => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  switch (preset) {
    case "current-week":
      return {
        startDate: getStartOfCurrentWeek(),
        endDate: getEndOfCurrentWeek(),
      };
    case "last-7-days":
      return {
        startDate: getDaysAgo(6),
        endDate: today,
      };
    case "current-month":
      return {
        startDate: getStartOfCurrentMonth(),
        endDate: getEndOfCurrentMonth(),
      };
    case "last-3-months":
      return {
        startDate: getMonthsAgo(3),
        endDate: today,
      };
    default:
      return {
        startDate: today,
        endDate: today,
      };
  }
};

// Get month name from month number
export const getMonthName = (month: number): string => {
  return new Date(2000, month, 1).toLocaleString("default", { month: "long" });
};

// Get shortened day name from day number (0 = Sunday)
export const getDayName = (day: number): string => {
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day];
};
