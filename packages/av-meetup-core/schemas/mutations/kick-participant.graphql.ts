import { gql } from '@apollo/client/core';
import { KickParticipantInput } from '@av-meetup-core/types';

export const KICK_PARTICIPANT = gql(`
  mutation KickParticipant($data: KickParticipantInput!) {
    kickParticipant(data: $data) {
      message
    }
  }
`);

export interface KickParticipantResponse {
  kickParticipant: {
    message: string;
  };
}

export interface KickParticipantVariables {
  data: KickParticipantInput;
}
