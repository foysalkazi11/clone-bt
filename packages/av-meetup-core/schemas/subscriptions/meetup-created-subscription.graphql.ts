import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const MEETUP_CREATED_SUBSCRIPTION = gql`
  subscription MeetupCreated($data: MeetupSubscriptionInput) {
    meetupCreated(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface MeetupCreatedResponse {
  meetupCreated: AVMeetup;
}
