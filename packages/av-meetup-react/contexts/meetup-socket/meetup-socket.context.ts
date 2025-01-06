import { createContext } from "react";
import { MeetupSocketService } from "@av-meetup-core/services";

export const MeetupSocketContext = createContext<
  MeetupSocketService | undefined
>(undefined);
