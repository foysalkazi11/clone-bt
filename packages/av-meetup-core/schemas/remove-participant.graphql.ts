import { gql } from '@apollo/client/core';
import { AVMeetup, ParticipantInput } from '../types';

export const REMOVE_PARTICIPANT = gql(`
   mutation RemoveParticipant($data: ParticipantInput!) {
    removeParticipant(data: $data) {
      message
      meetup {
        creatorId
        description
        participants{
          email
        }
      }
    }     
  }
`);

export interface RemoveParticipantResponse {
  removeParticipant: {
    message: string;
    meetup: AVMeetup;
  };
}

export interface RemoveParticipantVariables {
  data: ParticipantInput;
}
