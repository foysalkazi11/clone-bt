// "use client";
import { useEffect, useRef, useState } from "react";

const initialHeight = 60;
const minHeight = 60;

const useResizeMessageBox = () => {
  const [height, setHeight] = useState(initialHeight);
  const [isResizing, setIsResizing] = useState(false);
  const resizeIconRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const windowHeight = useRef<number>(0);

  useEffect(() => {
    if (window) {
      windowHeight.current = window.innerHeight;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      windowHeight.current = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleTouchStart: React.TouchEventHandler<HTMLDivElement> = (event) => {
    if (resizeIconRef.current) {
      setIsResizing(true);
      event.preventDefault(); // Prevent default behavior
    }
  };

  const handleTouchMove: React.TouchEventHandler<HTMLDivElement> = (event) => {
    if (isResizing) {
      const calculateHight = Math.min(
        windowHeight.current - event.touches[0].clientY,
        windowHeight.current - 170,
      );

      const newHeight = Math.max(minHeight, calculateHight);

      setHeight(newHeight);
    }
  };

  const handleTouchEnd: React.TouchEventHandler<HTMLDivElement> = () => {
    setIsResizing(false);
  };

  return {
    height,
    setHeight,
    resizeIconRef,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    inputRef,
  };
};

export default useResizeMessageBox;
