import { gql } from "@apollo/client/core";
import { AVMeetupWithSession } from "../../types";
import { AV_MEETUP_SESSION_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const SESSION_STARTED_SUBSCRIPTION = gql`
  subscription SessionStarted($data: MeetupSubscriptionInput) {
    sessionStarted(data: $data) {
      ${AV_MEETUP_SESSION_GQL_SCHEMA}
    } 
  }
`;

export interface SessionStartedResponse {
  sessionStarted: AVMeetupWithSession;
}
