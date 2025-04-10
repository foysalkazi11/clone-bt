import { setHours, setMinutes } from "date-fns";

function dateTimeMerge(date: Date, time: string): Date {
  const [hour, minute] = time.split(":").map(Number);
  const withTime = setMinutes(setHours(date, hour), minute);
  return withTime;
}
export default dateTimeMerge;
