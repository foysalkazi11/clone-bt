// Convert duration from seconds to a more readable format with labels
export function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  let result = "";

  if (hours > 0) {
    result += `${hours} hour${hours !== 1 ? "s" : ""} `;
  }

  if (minutes > 0) {
    result += `${minutes} minute${minutes !== 1 ? "s" : ""} `;
  }

  if (hours === 0 && minutes === 0) {
    result += `${remainingSeconds} second${remainingSeconds !== 1 ? "s" : ""}`;
  }

  return result.trim();
}

// Example usage
// const duration1 = 27.74475; // in seconds
// const duration2 = 3671; // in seconds (1 hour, 1 minute, 11 seconds)
// const duration3 = 7320; // in seconds (2 hours, 2 minutes)

// console.log(formatDuration(duration1)); // Output: "27 seconds"
// console.log(formatDuration(duration2)); // Output: "1 hour 1 minute"
// console.log(formatDuration(duration3)); // Output: "2 hours 2 minutes"

// Convert file size from bytes to KB, MB, GB
export function formatFileSize(bytes: number) {
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  if (bytes === 0) return "0 Byte";
  const i = parseInt(
    Math.floor(Math.log(bytes) / Math.log(1024)).toString(),
    10,
  );
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
}
