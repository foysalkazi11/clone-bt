import { formatDistance } from "date-fns";

function getDateDistance(date: string | number) {
  if (!date) return;
  const eventDate = new Date(+date);
  const today = new Date();

  return formatDistance(eventDate, today, { addSuffix: true });
}

export default getDateDistance;
