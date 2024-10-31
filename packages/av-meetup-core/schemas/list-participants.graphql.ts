import { gql } from "@apollo/client/core";
import { AVParticipant } from "../types";
import { AV_MEETUP_PARTICIPANT_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const LIST_PARTICIPANTS = gql(`
 query ListParticipants($meetupId: String!) {
      listParticipants(meetupId: $meetupId) {
        ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
      }
    }
`);

export interface ListParticipantResponse {
  listParticipants: AVParticipant[];
}

export interface ListParticipantVariables {
  meetupId: string;
}
