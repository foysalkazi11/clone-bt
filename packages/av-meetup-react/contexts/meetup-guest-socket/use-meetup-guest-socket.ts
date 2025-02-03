import { MeetupGuestSocketContext } from "@av-meetup-react/contexts";
import { useContext, useEffect } from "react";
import { MeetupSocketListener } from "@av-meetup-core/types";

export function useMeetupGuestSocket() {
  const context = useContext(MeetupGuestSocketContext);
  if (!context) {
    throw new Error(
      "useMeetupSocket must be used within a MeetupSocketProvider. Context is undefined.",
    );
  }

  return context;
}

export function useMeetupGuestSocketListener<
  Ev extends keyof MeetupSocketListener = keyof MeetupSocketListener,
>(event: Ev, listener: MeetupSocketListener[Ev]) {
  const context = useMeetupGuestSocket();
  useEffect(() => {
    context.client.on(event, listener as never);
    return () => {
      context.client.off(event, listener as never);
    };
  }, [event, listener, context.client]);
}
