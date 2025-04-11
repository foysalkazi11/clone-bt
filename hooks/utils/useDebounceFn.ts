import { useEffect, useRef, useState, useCallback } from "react";

/**
 * A versatile hook that can debounce both values and functions
 *
 * @param valueOrFn - Either a value to be debounced or a function to debounce
 * @param delay - Time in milliseconds to debounce
 * @param options - Additional configuration options
 * @returns Either the debounced value or a debounced function depending on the input
 */
function useDebounce<T>(
  valueOrFn: T,
  delay: number,
  options?: {
    leading?: boolean; // If true, executes on the leading edge of the timeout
    maxWait?: number; // Maximum time to wait before forcing execution
  },
): T extends Function ? (...args: any[]) => void : T {
  // For value debouncing
  const [debouncedValue, setDebouncedValue] = useState<any>(
    typeof valueOrFn !== "function" ? valueOrFn : undefined,
  );

  // Refs to track timeout and arguments
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const maxWaitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastCallTimeRef = useRef<number>(0);
  const lastArgsRef = useRef<any[]>([]);

  // Clean up timers
  const clearTimeouts = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (maxWaitTimeoutRef.current) {
      clearTimeout(maxWaitTimeoutRef.current);
      maxWaitTimeoutRef.current = null;
    }
  };

  // Handle functions
  const debouncedFn = useCallback(
    (...args: any[]) => {
      if (typeof valueOrFn !== "function") return;

      const fn = valueOrFn as Function;
      const now = Date.now();
      lastArgsRef.current = args;

      // Execute immediately for leading edge
      if (options?.leading && Date.now() - lastCallTimeRef.current > delay) {
        lastCallTimeRef.current = now;
        fn(...args);
        return;
      }

      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set maximum wait timeout if not already set
      if (options?.maxWait && !maxWaitTimeoutRef.current) {
        maxWaitTimeoutRef.current = setTimeout(() => {
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          fn(...lastArgsRef.current);
          lastCallTimeRef.current = Date.now();
          maxWaitTimeoutRef.current = null;
        }, options.maxWait);
      }

      // Set main debounce timeout
      timeoutRef.current = setTimeout(() => {
        fn(...args);
        lastCallTimeRef.current = Date.now();
        timeoutRef.current = null;

        // Clear maxWait timeout if it exists
        if (maxWaitTimeoutRef.current) {
          clearTimeout(maxWaitTimeoutRef.current);
          maxWaitTimeoutRef.current = null;
        }
      }, delay);
    },
    [valueOrFn, delay, options?.leading, options?.maxWait],
  );

  // Handle values
  useEffect(() => {
    // Skip for function inputs
    if (typeof valueOrFn === "function") return;

    const handler = setTimeout(() => {
      setDebouncedValue(valueOrFn);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [valueOrFn, delay]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimeouts();
    };
  }, []);

  // Return the appropriate type based on input
  return (
    typeof valueOrFn === "function" ? debouncedFn : debouncedValue
  ) as any;
}

export default useDebounce;
