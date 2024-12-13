function getFileExtension(filename: string) {
  // Find the last dot in the filename
  const lastDotIndex = filename.lastIndexOf(".");

  // If there is no dot, return an empty string
  if (lastDotIndex === -1) return "";

  // Return the substring after the last dot
  return filename.substring(lastDotIndex + 1);
}

export default getFileExtension;

export const fileNameWithoutExtension = (name: string): string =>
  name.replace(/\.[^/.]+$/, "");
