const playSound = (src?: string) => {
  const audio = new Audio(src || "/assets/audio"); // Replace with your sound file path
  audio.play().catch((error) => console.error("Error playing sound:", error));
};

export default playSound;
