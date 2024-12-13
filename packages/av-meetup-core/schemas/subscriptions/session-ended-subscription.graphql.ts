import { gql } from "@apollo/client/core";
import { AVMeetupWithSession } from "../../types";
import { AV_MEETUP_SESSION_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const SESSION_ENDED_SUBSCRIPTION = gql`
  subscription SessionEnded($data: MeetupSubscriptionInput) {
    sessionEnded(data: $data) {
      ${AV_MEETUP_SESSION_GQL_SCHEMA}
    } 
  }
`;

export interface SessionEndedResponse {
  sessionEnded: AVMeetupWithSession;
}
