import { gql } from "@apollo/client/core";
import { AVMeetup, CreateMeetupInput } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const CREATE_MEETUP = gql(`
  mutation CreateMeetup($data: CreateMeetupDto!) {
      createMeetup(data: $data) {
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
