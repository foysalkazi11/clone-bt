import { gql } from "@apollo/client/core";
import { AVMeetup, ParticipantInput } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const REMOVE_PARTICIPANT = gql(`
   mutation RemoveParticipant($data: ParticipantInput!) {
    removeParticipant(data: $data) {
      message
      meetup {
        ${AV_MEETUP_GQL_SCHEMA}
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
