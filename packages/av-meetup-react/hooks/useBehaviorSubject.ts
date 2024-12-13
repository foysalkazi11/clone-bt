import { BehaviorSubject } from "rxjs";
import { useEffect, useState } from "react";

export function useBehaviorSubject<T>(subject: BehaviorSubject<T>): T {
  const [state, setState] = useState<T>(subject.value);

  useEffect(() => {
    const subscription = subject.subscribe({ next: setState });
    return () => {
      subscription.unsubscribe();
    };
  }, [subject, setState]);

  return state;
}
