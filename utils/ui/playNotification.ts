type TONE = "notification" | "call" | "message";

function playNotification(tone: TONE = "notification") {
  const audio = new Audio(`/assets/audio/${tone}.mp3`);
  audio.play().catch((error) => {
    if (error.name === "NotAllowedError") {
      console.warn("Audio playback failed: User interaction required.");
    } else {
      console.error("Audio playback error:", error);
    }
  });
}

export default playNotification;

export function playRingtone(
  audio: HTMLAudioElement,
  duration: number,
  onEnd?: () => void,
) {
  let elapsedTime = 0; // Track elapsed time in milliseconds

  function playLoop() {
    audio.currentTime = 0; // Reset to the beginning
    audio.play();

    // Add an event listener to handle when the audio ends
    audio.addEventListener(
      "ended",
      () => {
        elapsedTime += audio.duration * 1000; // Update elapsed time

        if (elapsedTime < duration) {
          playLoop(); // Replay the audio if duration is not reached
        } else {
          audio.pause(); // Stop playback
          audio.currentTime = 0; // Reset audio to the start
          if (onEnd) onEnd();
        }
      },
      { once: true }, // Ensure the event listener is called only once per loop
    );
  }

  // Start the playback
  playLoop();
}
