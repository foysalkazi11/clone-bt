import { gql } from "@apollo/client/core";

export const KICK_THE_MEETUP_PARTICIPANT = gql(`
  mutation KickTheMeetupParticipant($meetupId: String!) {
    kickTheParticipant(data: {meetupId: $meetupId})
  }
`);

export interface KickTheMeetupParticipantResponse {
  kickTheParticipant: string;
}

export interface KickTheMeetupParticipantVariables {
  meetupId: string;
}
