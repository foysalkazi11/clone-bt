import { gql } from "@apollo/client/core";
import { AVMeetup, UpdateParticipantRoleInput } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const UPDATE_PARTICIPANT_ROLE = gql(`
   mutation UpdateParticipantRole($data: UpdateParticipantRoleDto!) {
      updateParticipantRole(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface UpdateParticipantRoleResponse {
  updateParticipantRole: AVMeetup;
}

export interface UpdateParticipantRoleVariables {
  data: UpdateParticipantRoleInput;
}
