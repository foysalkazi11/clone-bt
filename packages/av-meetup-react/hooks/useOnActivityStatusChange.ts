import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "@av-meetup-react/hooks/useObservable";

export function useOnActivityStatusChange(callback: (value: boolean) => void) {
  const { observers } = useMeetup();

  useObservable(observers.activityObserver, callback);
}