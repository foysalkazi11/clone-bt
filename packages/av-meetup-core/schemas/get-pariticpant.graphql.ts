import { gql } from "@apollo/client/core";
import { AVParticipant, ParticipantInput } from "../types";
import { AV_MEETUP_PARTICIPANT_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const GET_PARTICIPANT = gql(`
 query GetParticipant($find: ParticipantInput!) {
      getParticipant(find: $find) {
        ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
      }
    }
`);

export interface GetParticipantResponse {
  getParticipant: AVParticipant;
}

export interface GetParticipantVariables {
  find: ParticipantInput;
}
