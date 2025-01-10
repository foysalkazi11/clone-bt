import { PropsWithChildren, useMemo } from "react";
import { MeetupGuestSocketService } from "@av-meetup-core/services";
import { MeetupGuestSocketContext } from "@av-meetup-react/contexts";
import { PreventEmptyContext } from "@av-meetup-react/components/prevent-empty-context";

export function MeetupGuestSocketProvider(props: PropsWithChildren) {
  const socketService = useMemo(() => {
    return MeetupGuestSocketService.connect();
  }, []);

  return (
    <MeetupGuestSocketContext.Provider value={socketService}>
      <PreventEmptyContext context={MeetupGuestSocketContext}>
        {props.children}
      </PreventEmptyContext>
    </MeetupGuestSocketContext.Provider>
  );
}
