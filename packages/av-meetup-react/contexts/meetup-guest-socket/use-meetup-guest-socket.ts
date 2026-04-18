import { MeetupGuestSocketContext } from "@av-meetup-react/contexts";
import { useContext, useEffect } from "react";
import { MeetupSocketListener } from "@av-meetup-core/types";

export function useMeetupGuestSocket() {
  const context = useContext(MeetupGuestSocketContext);
  // Returns undefined when provider is absent (fallback/unauthenticated paths) — callers must guard
  return context;
}

export function useMeetupGuestSocketListener<
  Ev extends keyof MeetupSocketListener = keyof MeetupSocketListener,
>(event: Ev, listener: MeetupSocketListener[Ev]) {
  const context = useMeetupGuestSocket();
  useEffect(() => {
    if (!context) return;
    context.client.on(event, listener as never);
    return () => {
      context.client.off(event, listener as never);
    };
  }, [event, listener, context]);
}
