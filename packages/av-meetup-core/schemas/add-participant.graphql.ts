import { gql } from "@apollo/client/core";
import { AddParticipantInput, AVMeetup } from "../types";

export const ADD_PARTICIPANT = gql(`
   mutation AddParticipant($data: AddMeetupParticipant!) {
      addParticipant(data: $data) {
        id
        email
      }
    }
`);

export interface AddParticipantResponse {
  addParticipant: AVMeetup;
}

export interface AddParticipantVariables {
  data: AddParticipantInput;
}
