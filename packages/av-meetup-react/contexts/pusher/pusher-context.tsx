import Pusher from "pusher-js";
import { createContext } from "react";

export interface PusherContextState {
  instance?: Pusher;
}

export const PusherContext = createContext<PusherContextState | undefined>(
  undefined,
);
