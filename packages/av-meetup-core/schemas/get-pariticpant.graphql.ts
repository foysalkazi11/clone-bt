import { gql } from "@apollo/client/core";
import { AVParticipant, ParticipantInput } from "../types";

export const GET_PARTICIPANT = gql(`
 query GetParticipant($find: ParticipantInput!) {
      getParticipant(find: $find) {
        id
        email
        bigTopaId
        role
        image
        displayName
      }
    }
`);

export interface GetParticipantResponse {
  getParticipant: AVParticipant;
}

export interface GetParticipantVariables {
  find: ParticipantInput;
}
