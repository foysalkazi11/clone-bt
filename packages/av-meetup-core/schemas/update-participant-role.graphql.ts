import { gql } from "@apollo/client/core";
import { AVMeetup, UpdateParticipantRoleInput } from "../types";

export const UPDATE_PARTICIPANT_ROLE = gql(`
   mutation UpdateParticipantRole($data: UpdateParticipantRoleDto!) {
      updateParticipantRole(data: $data) {
        id
      }
    }
`);

export interface UpdateParticipantRoleResponse {
  updateParticipantRole: AVMeetup;
}

export interface UpdateParticipantRoleVariables {
  data: UpdateParticipantRoleInput;
}
