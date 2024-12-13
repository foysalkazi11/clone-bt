/**
 * Formats a date into a relative time string.
 * @param createdDate - The date object.
 * @returns A formatted string representing the relative time.
 * @throws {Error} If the input cannot be parsed into a valid date.
 */

function getDateAgo(date: Date): string {
  const now = Date.now();
  const diffInMilliseconds = now - date.getTime();
  const diffInSeconds = Math.floor(diffInMilliseconds / 1000);

  if (diffInSeconds < 60) return "just now";

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes !== 1 ? "s" : ""} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours !== 1 ? "s" : ""} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 365) {
    return `${diffInDays} day${diffInDays !== 1 ? "s" : ""} ago`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  const remainingDays = diffInDays % 365;
  return `${diffInYears} year${diffInYears !== 1 ? "s" : ""} ago and ${remainingDays} day${remainingDays !== 1 ? "s" : ""}`;
}

export default getDateAgo;
