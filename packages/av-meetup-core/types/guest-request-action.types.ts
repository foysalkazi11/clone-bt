import { MeetupGuestRequestActionEnum } from "@av-meetup-core/enums";

export interface GuestRequestActionTypes {
  action: MeetupGuestRequestActionEnum;
  meetup: string;
  session: string;
}
