import { gql } from "@apollo/client/core";
import { AVParticipant } from "../types";

export const LIST_PARTICIPANTS = gql(`
 query ListParticipants($meetupId: String!) {
      listParticipants(meetupId: $meetupId) {
        id
        email
        bigTopaId
      }
    }
`);

export interface ListParticipantResponse {
  listParticipants: AVParticipant[];
}

export interface ListParticipantVariables {
  meetupId: string;
}
