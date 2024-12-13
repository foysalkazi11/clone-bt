type TimeUnit = "second" | "seconds" | "minute" | "minutes" | "hour" | "hours" | "day" | "days";

export function convertToRelativeTime(dataString: string): string {
  // Parse the date string into a Date object
  const date = new Date(dataString);

  // Get the current time
  const now = new Date();

  // Calculate the difference in milliseconds
  const difference = now.getTime() - date.getTime();

  // Handle negative difference (future date)
  if (difference < 0) {
    return "Date in the future";
  }

  // Calculate the difference in years and months
  const years = now.getFullYear() - date.getFullYear();
  const months = now.getMonth() - date.getMonth() + years * 12;

  // Choose the most appropriate unit based on the difference
  let unit: string;
  let unitAmount: number;
  if (years > 0) {
    unit = years === 1 ? "year" : "years";
    unitAmount = years;
  } else if (months > 0) {
    unit = months === 1 ? "month" : "months";
    unitAmount = months;
  } else {
    // Handle less than a month difference (use the original logic)
    const seconds = Math.floor(difference / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      unit = days === 1 ? "day" : "days";
      unitAmount = days;
    } else if (hours > 0) {
      unit = hours === 1 ? "hour" : "hours";
      unitAmount = hours;
    } else if (minutes > 0) {
      unit = minutes === 1 ? "minute" : "minutes";
      unitAmount = minutes;
    } else {
      unit = seconds === 1 ? "second" : "seconds";
      unitAmount = seconds;
    }
  }

  // Return the formatted relative time string
  return `${unitAmount} ${unit} ago`;
}

// Example usage
// const dataString: string = "2024-02-23T12:43:49.628Z";
// const relativeTime: string = convertToRelativeTime(dataString);
// console.log(relativeTime); // Output: "86 days ago" (assuming today is May 10, 2024)
