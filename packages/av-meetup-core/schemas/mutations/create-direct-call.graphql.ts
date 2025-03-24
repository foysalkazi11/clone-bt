import { gql } from "@apollo/client/core";
import { AVMeetup, CreateMeetupInput } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const CREATE_DIRECT_CALL_MEETUP = gql(`
  mutation createDirectCallMeetup($data: CreateMeetupDto!) {
      createDirectCallMeetup(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface CreateMeetupResponse {
  createMeetup: AVMeetup;
}

export interface CreateMeetupVariables {
  data: CreateMeetupInput;
}
