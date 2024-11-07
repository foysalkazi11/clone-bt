import { Subject } from "rxjs";
import { useSubject } from "@av-meetup-react/hooks/useSubject";
import { useMeetup } from "@av-meetup-react/contexts";

export function useRoomDisconnect(callback: () => void) {
  const { subjects } = useMeetup();
  useSubject(subjects.roomDisconnect, () => {
    callback();
  });
}
