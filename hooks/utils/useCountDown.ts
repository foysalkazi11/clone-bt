import { useEffect, useState, useCallback } from "react";

const useCountDown = (initialMinutes: number) => {
  const [count, setCount] = useState(initialMinutes * 60); // Convert minutes to seconds
  const [isRunning, setIsRunning] = useState(false);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);

  const start = useCallback(() => {
    if (!isRunning) {
      setIsRunning(true);
      const id = setInterval(() => {
        setCount((prevCount) => {
          if (prevCount <= 1) {
            clearInterval(id);
            setIsRunning(false);
            return 0; // Stop at 0
          }
          return prevCount - 1;
        });
      }, 1000);
      setIntervalId(id);
    }
  }, [isRunning]);

  const stop = useCallback(() => {
    if (isRunning && intervalId) {
      clearInterval(intervalId);
      setIsRunning(false);
    }
  }, [isRunning, intervalId]);

  const reset = useCallback(
    (newInitialMinutes?: number) => {
      stop();
      setCount(
        newInitialMinutes ? newInitialMinutes * 60 : initialMinutes * 60,
      ); // Reset to new or initial value
    },
    [stop, initialMinutes],
  );

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  useEffect(() => {
    return () => {
      stop(); // Cleanup on unmount
    };
  }, [stop]);

  return { time: formatTime(count), start, stop, reset };
};

export default useCountDown;
