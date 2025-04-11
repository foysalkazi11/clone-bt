
import { gql } from "@apollo/client/core";
import { AVMeetup, CreateDirectCallDto } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const CREATE_DIRECT_CALL_MEETUP = gql(`
  mutation createDirectCallMeetup($data: DirectCallDto!) {
      createDirectCallMeetup(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface CreateDirectCallResponse {
  createDirectCallMeetup: AVMeetup;
}

export interface CreateDirectCallVariables {
  data: CreateDirectCallDto;
}
