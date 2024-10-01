function formatTime(time: number) {
  const minutes = Math.floor(time / 60);
  const second = Math.floor(time % 60);

  return `${minutes}:${second < 10 ? "0" : ""}${second}`;
}

export default formatTime;
