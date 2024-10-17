import React, { useEffect, useState } from "react";
import styles from "./Wave.module.scss";

const Wave = ({ isSpeaking }: { isSpeaking: boolean }) => {
  const [activeLine, setActiveLine] = useState(0); // Track which line is active
  const [direction, setDirection] = useState(1); // Track the direction of the wave (1 = up, -1 = down)

  useEffect(() => {
    let interval: any;
    if (isSpeaking) {
      interval = setInterval(() => {
        setActiveLine((prevLine) => {
          // Change the direction when reaching the top or bottom
          if (prevLine === 5 && direction === 1) {
            setDirection(-1); // Start moving down
          } else if (prevLine === 0 && direction === -1) {
            setDirection(1); // Start moving up
          }
          return prevLine + direction;
        });
      }, 200); // Change every 200ms for smooth animation
    } else {
      setActiveLine(0); // Reset to bottom line when not speaking
      setDirection(1); // Reset direction to move up
    }

    return () => clearInterval(interval);
  }, [isSpeaking, direction]);

  return (
    <div className={styles.waveContainer}>
      {Array(6)
        .fill("")
        .map((_, index) => (
          <div
            key={index}
            className={`${styles.waveLine} ${activeLine === index ? styles["waveLine__active"] : ""}`}
          />
        ))}
    </div>
  );
};

export default Wave;
