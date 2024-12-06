/**
 * Calculates the timestamp for 10 minutes before the given end time.
 * @param endTime - The end time of the meeting as a string or Date.
 * @returns The timestamp for 10 minutes before the end time in milliseconds.
 */
export function calculateTenMinutesBeforeEnd(endTime: string | Date): number {
  const endTimestamp = new Date(endTime).getTime();
  // 10 minutes in milliseconds
  return endTimestamp - 10 * 60 * 1000;
}

export function calculateOneMinuteBeforeEnd(endTime: string | Date): number {
  const endTimestamp = new Date(endTime).getTime();
  return endTimestamp - 60 * 1000;
}
