import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const MEETUP_UPDATED_SUBSCRIPTION = gql`
  subscription MeetupUpdated($data: MeetupSubscriptionInput) {
    meetupUpdated(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface MeetupUpdatedResponse {
  meetupUpdated: AVMeetup;
}
