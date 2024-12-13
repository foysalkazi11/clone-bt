import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const MEETUP_DELETED_SUBSCRIPTION = gql`
  subscription MeetupDeleted($data: MeetupSubscriptionInput) {
    meetupDeleted(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface MeetupDeletedResponse {
  meetupDeleted: AVMeetup;
}
