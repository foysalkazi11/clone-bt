import { DurationUnit } from "@av-meetup-core/enums";
import { DurationUnitEnum } from "@type/graphql";
import { addMinutes, format } from "date-fns";

export function calculateTimeDuration(
  startTime: string,
  endTime: string,
): string {
  // Convert to Date objects
  const start = new Date(startTime || Date.now());
  const end = new Date(endTime || Date.now());

  // Calculate the difference in milliseconds
  const diffInMs = end.getTime() - start.getTime();

  // Convert the difference to total minutes
  const diffInMinutes = Math.floor(diffInMs / 1000 / 60);

  // If the difference is less than an hour, show only minutes
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m`;
  }

  // Otherwise, calculate hours and minutes
  const hours = Math.floor(diffInMinutes / 60);
  const minutes = diffInMinutes % 60;

  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function formatEventTime(
  startTime: string,
  endTime: string = "",
  duration = 0,
  durationUnit: string = DurationUnit.Minutes, // Default to minutes
) {
  if (!startTime) return { duration: "", time: "" };

  const startDate = new Date(startTime);

  // Convert duration based on unit
  const durationInMinutes =
    durationUnit === DurationUnit.Hours ||
    durationUnit === DurationUnitEnum.Hours
      ? duration * 60
      : duration;

  const formattedStartTime = format(startDate, "h:mma");
  const formattedEndTime =
    format(addMinutes(startDate, durationInMinutes), "h:mma") || endTime;

  const formattedDate = format(startDate, "EEEE, MMM d, yyyy");

  return {
    duration: `${formattedStartTime} - ${formattedEndTime}`,
    time: `${formattedDate}`,
  };
}
