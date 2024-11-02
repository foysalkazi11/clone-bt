import { gql } from "@apollo/client/core";
import { AddParticipantInput, AVMeetup } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const ADD_PARTICIPANT = gql(`
   mutation AddParticipant($data: AddMeetupParticipant!) {
      addParticipant(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface AddParticipantResponse {
  addParticipant: AVMeetup;
}

export interface AddParticipantVariables {
  data: AddParticipantInput;
}
