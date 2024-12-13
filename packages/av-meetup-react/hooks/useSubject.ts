import { Subject } from "rxjs";
import { useEffect } from "react";

export function useSubject<T>(
  subject: Subject<T>,
  callback: (value: T) => void,
) {
  useEffect(() => {
    const subscription = subject.subscribe({ next: callback });
    return () => {
      subscription.unsubscribe();
    };
  }, [subject, callback]);
}
