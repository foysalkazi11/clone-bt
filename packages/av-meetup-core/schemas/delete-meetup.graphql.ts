import { gql } from "@apollo/client/core";
import { AVMeetup } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const DELETE_MEETUP = gql(`
  mutation DeleteMeetup($id: String!) {
      deleteMeetup(id: $id) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface DeleteMeetupResponse {
  deleteMeetup: AVMeetup;
}

export interface DeleteMeetupVariables {
  id: string;
}
