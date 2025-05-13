import { Observable, Subject } from "rxjs";
import { useEffect } from "react";

export function useObservable<T>(
  observable?: Observable<T>,
  callback?: (value: T) => void,
) {
  useEffect(() => {
    const subscription = observable?.subscribe({ next: callback });
    return () => {
      subscription?.unsubscribe();
    };
  }, [observable, callback]);
}
