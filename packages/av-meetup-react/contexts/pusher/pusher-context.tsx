import Pusher, { Channel } from "pusher-js";
import { createContext } from "react";

export interface PusherContextState {
  instance?: Pusher;
  channel?: Channel;
  userId?: string;
  update: (tenant?: string, token?: string) => void;
}

export const PusherContext = createContext<PusherContextState | undefined>(
  undefined,
);
