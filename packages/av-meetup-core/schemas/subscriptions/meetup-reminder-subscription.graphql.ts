import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const MEETUP_REMINDER_SUBSCRIPTION = gql`
  subscription MeetupReminder($data: MeetupSubscriptionInput) {
    meetupReminder(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface MeetupReminderResponse {
  meetupReminder: AVMeetup;
}
