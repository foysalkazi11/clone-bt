export function keepTillComma(str: string) {
  const parts = str.split(",");
  if (parts.length > 0) {
    return parts[0].trim(); // Trim removes any leading or trailing spaces
  }
  return str; // Return the original string if there's no comma
}
