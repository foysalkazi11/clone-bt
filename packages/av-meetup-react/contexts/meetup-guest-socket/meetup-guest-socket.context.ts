import { createContext } from "react";
import { MeetupGuestSocketService } from "@av-meetup-core/services";

export const MeetupGuestSocketContext = createContext<
  MeetupGuestSocketService | undefined
>(undefined);
