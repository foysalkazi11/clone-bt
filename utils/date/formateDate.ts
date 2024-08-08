import { differenceInDays, format } from "date-fns";

export const formatDateDetails = (dateStr: string) => {
  if (!dateStr) return "";
  const date = new Date(+dateStr);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (differenceInDays(now, date) === 0) {
    return `Today at ${format(date, "h:mm:ss a")}`;
  } else if (differenceInDays(now, date) === 1) {
    return `Yesterday at ${format(date, "h:mm:ss a")}`;
  } else {
    return `${format(date, "MMM do")} at ${format(date, "h:mm:ss a")}`;
  }
};

// Example usage:
//const dateStr = "1722876966019";
//console.log(formatDateString(dateStr));  "Today at 9:12:34 AM" / "Yesterday 10:34: 45 PM" / "Aug 5th at 12: 23:45 AM"
