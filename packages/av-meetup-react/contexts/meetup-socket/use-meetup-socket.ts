import { MeetupSocketContext } from "./meetup-socket.context";
import { useContext, useEffect } from "react";
import { MeetupSocketListener } from "@av-meetup-core/types";

export function useMeetupSocket() {
  const context = useContext(MeetupSocketContext);
  if (!context) {
    throw new Error(
      "useMeetupSocket must be used within a MeetupSocketProvider. Context is undefined.",
    );
  }

  return context;
}

export function useSocketListener<
  Ev extends keyof MeetupSocketListener = keyof MeetupSocketListener,
>(event: Ev, listener: MeetupSocketListener[Ev]) {
  const context = useMeetupSocket();
  useEffect(() => {
    context?.socket?.on(event, listener as never);
    return () => {
      context?.socket?.off(event, listener as never);
    };
  }, [event, listener, context?.socket]);
}
