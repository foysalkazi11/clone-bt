/**
 * Parses a meetup start time (session.startedAt or startTime) into a Date.
 * Safe for API ISO strings, millisecond numbers, and Date instances.
 */
export function parseMeetupStartTime(
  value: string | Date | number | null | undefined,
): Date {
  if (value == null) {
    return new Date();
  }
  return new Date(value);
}
