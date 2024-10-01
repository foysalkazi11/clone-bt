type ValuePiece = Date | null;
export function formatDateForJoinDate(dateString: string | Date): string {
  if (!dateString) {
    return "";
  }
  // Create a new Date object from the provided date string
  const date = new Date(dateString);

  // Extract year, month, and day from the date object
  const year = date.getFullYear();

  // JavaScript months are 0-based, so we add 1 to get the correct month
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  // Concatenate the year, month, and day with '-' separator
  const formattedDate = `${year}-${month}-${day}`;

  return formattedDate;
}

export function isGreaterThanValid(before: string, after: string) {
  const lessThanDate = new Date(before);
  const greaterThanDate = new Date(after);

  return greaterThanDate > lessThanDate;
}
