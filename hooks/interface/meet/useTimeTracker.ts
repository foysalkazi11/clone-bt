import { differenceInSeconds, addSeconds, format } from "date-fns";
import { useState, useEffect } from "react";

const useTimeTracker = (startTime: Date) => {
  const [timerRunning, setTimerRunning] = useState(false); // Controls if the timer is running
  const [timerSeconds, setTimerSeconds] = useState(0); // Timer value in seconds
  const [now, setNow] = useState(Date.now()); // Tracks current time for clock and duration

  // Effect to update the clock and duration
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setNow(Date.now()); // Update every second
    }, 1000);

    return () => clearInterval(clockInterval); // Cleanup on unmount
  }, []);

  // Effect to handle the timer
  useEffect(() => {
    if (!timerRunning) return; // Exit if the timer is stopped

    const timerInterval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1); // Increment timer every second
    }, 1000);

    return () => clearInterval(timerInterval); // Cleanup on stop or unmount
  }, [timerRunning]);

  // Format the clock (current time) with AM/PM and no seconds
  const clock = format(now, "hh:mm a"); // Example: 01:45 PM

  // Format the duration (from start time to now)
  const elapsedSeconds = differenceInSeconds(
    new Date(now),
    new Date(startTime),
  );
  //const duration = `${Math.floor(elapsedSeconds / 3600)} : ${Math.floor((elapsedSeconds % 3600) / 60)} : ${elapsedSeconds % 60}`;
  // Format the duration with leading zeros
  const hours = Math.floor(elapsedSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((elapsedSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (elapsedSeconds % 60).toString().padStart(2, "0");
  const duration = `${hours}:${minutes}:${seconds}`;

  // Format the timer (counting up)
  const timer = format(addSeconds(new Date(0), timerSeconds), "mm:ss");

  // Start/Stop the timer
  const toggleTimer = () => setTimerRunning((prev) => !prev);

  // Reset the timer
  const resetTimer = () => {
    setTimerRunning(false); // Stop the timer
    setTimerSeconds(0); // Reset to 0
  };

  console.log("useTimeTracker initialized with startTime:", startTime);

  return {
    timer,
    clock,
    duration,
    toggleTimer,
    resetTimer,
    timerRunning,
  };
};

export default useTimeTracker;
