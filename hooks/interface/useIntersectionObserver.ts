import React, { useCallback, useRef } from "react";

const useIntersectionObserver = (handler: (el: HTMLDivElement) => void) => {
  const observer = useRef<IntersectionObserver | null>(null);

  const lastMessageRef = useCallback(
    (node: any) => {
      // If no HTML element passed
      if (!node) return;

      // Disabling the previous observer as we would be installing new observer
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        const firstEl = entries[0];
        if (firstEl.isIntersecting) {
          handler(node);
        }
      });
      observer.current.observe(node);
      return () => observer.current?.disconnect();
    },
    [handler],
  );

  return lastMessageRef;
};

export default useIntersectionObserver;
