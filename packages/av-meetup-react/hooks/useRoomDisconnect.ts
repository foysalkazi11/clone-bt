import { Subject } from "rxjs";
import { useSubject } from "@av-meetup-react/hooks/useSubject";
import { useMeetup } from "@av-meetup-react/contexts";

export function useRoomDisconnect(callback: () => void) {
  const { subjects } = useMeetup();
  useSubject(subjects.roomDisconnect, (event) => {
    console.log("event roomDisconnect", event);
    if (event === "disconnect") {
      console.log("callback event roomDisconnect", event);
      callback();
    }
  });
}
