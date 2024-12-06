import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "@av-meetup-react/hooks/useObservable";
import { MeetupEndReminder } from "@av-meetup-core/types";

export function useOnMeetupEndReminder(
  callback: (value: MeetupEndReminder) => void,
) {
  const { observers } = useMeetup();
  // const [lastStatus, setLastStatus] = useState<AVMeetupEndStatus | null>(null);

  useObservable(observers.meetupEndObserver, (value) => {
    callback(value);
  });
}
