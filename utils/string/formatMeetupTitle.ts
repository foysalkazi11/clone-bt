/**
 * Formats meetup title by converting timestamps to local format
 * Handles titles like "Instant Meeting - 06/27/2025, 04:58:48" and converts to local timezone
 * Returns regular titles unchanged if no timestamp is found
 */
export const formatMeetupTitle = (title: string | undefined): string => {
  if (!title || title.trim() === "") return title || "";

  // Pattern to match "Instant Meeting - MM/DD/YYYY, HH:MM:SS" format
  const timestampPattern =
    /^(.*?)\s*-\s*(\d{2}\/\d{2}\/\d{4},\s*\d{2}:\d{2}:\d{2})$/;
  const match = title.match(timestampPattern);
  console.log({ match });

  if (!match) {
    // No timestamp found, return title as is
    return title;
  }

  const [, prefix, timestamp] = match;

  try {
    // Parse the timestamp (assuming it's in a standard format)
    // The format appears to be MM/DD/YYYY, HH:MM:SS
    const [datePart, timePart] = timestamp.split(", ");
    const [month, day, year] = datePart.split("/");
    const [hour, minute, second] = timePart.split(":");

    // Create a Date object using the local timezone
    // Use the ISO string format to ensure proper parsing
    const dateString = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:${second.padStart(2, "0")}`;
    const date = new Date(dateString);

    // Check if the date is valid
    if (isNaN(date.getTime())) {
      console.warn("Invalid date created from:", dateString);
      return title;
    }

    // Alternative approach: treat the timestamp as local time
    // Create date using local timezone constructor
    const localDate = new Date(
      parseInt(year),
      parseInt(month) - 1, // month is 0-indexed
      parseInt(day),
      parseInt(hour),
      parseInt(minute),
      parseInt(second),
    );

    // console.log("Original timestamp:", timestamp);
    // console.log("ISO date:", date);
    // console.log("Local date object:", localDate);

    // Format using the local date object
    const formattedDate = localDate.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });

    const formattedTime = localDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    // console.log("Formatted date:", formattedDate);
    // console.log("Formatted time:", formattedTime);

    // Return formatted title with local timestamp
    return `${prefix.trim()} - ${formattedDate}, ${formattedTime}`;
  } catch (error) {
    // If parsing fails, return original title
    console.warn("Failed to parse timestamp in meetup title:", error);
    return title;
  }
};
