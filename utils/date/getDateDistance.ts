import { formatDistanceToNow } from "date-fns";

function getDateDistance(date: string | number) {
  if (!date) return;

  let eventDate;
  // Check if the date is a Unix timestamp or a string date
  if (typeof date === "number" || !isNaN(Number(date))) {
    // Unix timestamp (milliseconds)
    eventDate = new Date(Number(date));
  } else {
    // String date
    eventDate = new Date(date);
  }

  return formatDistanceToNow(eventDate, { addSuffix: true })
    ?.replace("about ", "")
    ?.replace(" ago", "");
  // ?.replace(" seconds", "s")
  // ?.replace(" minutes", "min")
  // ?.replace(" hours", "h")
  // ?.replace(" days", "d")
  // ?.replace(" months", "m")
  // ?.replace(" years", "y");
}

export default getDateDistance;
