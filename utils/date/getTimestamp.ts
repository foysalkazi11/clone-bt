function getTimestamp() {
  const timestamp = Date.now();
  return String(timestamp).padStart(13, "0");
}

export default getTimestamp;
