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
