import Pusher from "pusher-js";
import { createContext } from "react";

export interface PusherContextState {
  instance?: Pusher;
  update: (tenant?: string, token?: string) => void;
}

export const PusherContext = createContext<PusherContextState | undefined>(
  undefined,
);
