type TONE = "notification" | "call" | "message";

function playNotification(tone: TONE = "notification") {
  const audio = new Audio(`/assets/audio/${tone}.mp3`);
  audio.play();
}

export default playNotification;
