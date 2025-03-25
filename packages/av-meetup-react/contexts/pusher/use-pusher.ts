import { useContext } from "react";
import { PusherContext } from "@av-meetup-react/contexts/pusher/pusher-context";

export function usePusher() {
  const state = useContext(PusherContext);

  if (!state) {
    throw new Error("usePusher must be used within a PusherProvider");
  }

  return state;
}
