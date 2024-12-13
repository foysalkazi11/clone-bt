import { gql } from "@apollo/client/core";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";
import { AVMeetup } from "@av-meetup-core/types";

export const GET_MEETUP = gql(`
 query GetMeetup($id: String!) {
      getMeetup(id: $id) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface GetMeetupResponse {
  getMeetup: AVMeetup;
}

export interface GetMeetupVariables {
  id: String;
}