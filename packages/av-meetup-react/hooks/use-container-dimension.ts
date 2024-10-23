'use client'

import {
  type RefObject,
  useRef,
  useEffect,
  useState,
  useCallback,
} from 'react';

export interface Dimensions {
  width: number;
  height: number;
}

export function useContainerDimensions(
  ref: RefObject<HTMLElement>
): Dimensions {
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  const [dimensions, setDimensions] = useState<Dimensions>({
    width: ref.current?.offsetWidth ?? 0,
    height: ref.current?.offsetHeight ?? 0,
  });

  const updateDimensions = useCallback(
    (clientWidth: number, clientHeight: number) => {
      setDimensions({
        width: Math.floor(clientWidth),
        height: Math.floor(clientHeight),
      });
    },
    [setDimensions]
  );

  const calculateDimensions = useCallback(() => {
    if (!ref.current) {
      return;
    }
    const containerWidth = ref.current.offsetWidth;
    const containerHeight = ref.current.offsetHeight;
    updateDimensions(containerWidth, containerHeight);
  }, [ref, updateDimensions]);

  useEffect(() => {
    const currentRef = ref.current;

    if (!currentRef) {
      return;
    }

    const resizeHandler = (entries: ResizeObserverEntry[]) => {
      const entry = entries.find((item) => currentRef === item.target);
      if (entry) {
        const { width, height } = entry.contentRect;
        updateDimensions(width, height);
      }
    };

    resizeObserverRef.current = new ResizeObserver(resizeHandler);
    resizeObserverRef.current.observe(currentRef);

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.unobserve(currentRef);
      }
    };
  }, [ref, updateDimensions]);

  useEffect(() => {
    calculateDimensions();
    window.addEventListener('resize', calculateDimensions);

    return () => {
      window.removeEventListener('resize', calculateDimensions);
    };
  }, [calculateDimensions]);

  return dimensions;
}
