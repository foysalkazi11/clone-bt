import { formatDistance } from "date-fns";

function getDateDistance(date: string | number) {
  const eventDate = new Date(date);
  const today = new Date();

  return formatDistance(eventDate, today, { addSuffix: true });
}

export default getDateDistance;
