import React from "react";
import styles from "./Wave.module.scss";

const Wave = ({ audioLevel }: { audioLevel: number }) => {
  const activeLines = Math.ceil(audioLevel * 6); // Map audioLevel to a range from 0 to 5
  return (
    <div className={styles.waveContainer}>
      {Array(6)
        .fill("")
        .map((_, index) => (
          <div
            key={index}
            className={`${styles.waveLine} ${
              index < activeLines ? styles["waveLine__active"] : ""
            }`}
          />
        ))}
    </div>
  );
};

export default Wave;
