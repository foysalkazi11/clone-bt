import { AVMeetupType } from "@av-meetup-core/enums";

export interface MeetupSubscriptionVariables {
  data?: MeetupSubscriptionInput;
}

export interface MeetupSubscriptionInput {
  spaceId?: string;
  roomId?: string;
  type?: AVMeetupType[];
}
