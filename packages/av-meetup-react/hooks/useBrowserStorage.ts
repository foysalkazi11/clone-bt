import { BrowserStorage } from "@av-meetup-core/utility";
import { useCallback, useMemo } from "react";

type StorageType = "local" | "session";

export function useBrowserStorage<
  T extends Record<string, unknown> = Record<string, unknown>,
>(storageType: StorageType = "local") {
  const storage = useMemo(() => {
    const backing = storageType === "local" ? localStorage : sessionStorage;
    return new BrowserStorage<T>(backing);
  }, [storageType]);

  const getValue = useCallback(
    <K extends keyof T>(key: K) => storage.getItem(key),
    [storage],
  );

  const setValue = useCallback(
    <K extends keyof T>(key: K, value: T[K]) => storage.setItem(key, value),
    [storage],
  );

  return { getValue, setValue };
}
