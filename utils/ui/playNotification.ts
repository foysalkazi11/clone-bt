type TONE = "notification" | "call" | "message";

function playNotification(tone: TONE = "notification") {
  const audio = new Audio(`/assets/audio/${tone}.mp3`);
  audio
    .play()
    .catch((error) => {
      if (error.name === "NotAllowedError") {
        console.warn("Audio playback failed: User interaction required.");
      } else {
        console.error("Audio playback error:", error);
      }
    });
}

export default playNotification;
