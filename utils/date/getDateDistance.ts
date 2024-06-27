import { formatDistanceToNow } from "date-fns";

function getDateDistance(date: string | number) {
  if (!date) return;
  const eventDate = new Date(+date);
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
