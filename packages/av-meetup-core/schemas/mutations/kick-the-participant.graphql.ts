import { gql } from "@apollo/client/core";
import type { KickTheParticipantInput } from "@av-meetup-core/types";

export const KICK_THE_MEETUP_PARTICIPANT = gql(`
  mutation KickTheMeetupParticipant($data: KickTheParticipantInput!) {
    kickTheParticipant(data: $data)
  }
`);

export interface KickTheMeetupParticipantResponse {
  kickTheParticipant: boolean | null;
}

export interface KickTheMeetupParticipantVariables {
  data: KickTheParticipantInput;
}
