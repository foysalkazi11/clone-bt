import { gql } from "@apollo/client/core";
import { AVMeetup, FilterOptionsInput } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const GET_MEETUPS = gql(`
  query GetMeetups($filter: FilterOptionsInput) {
      getMeetups(filter: $filter) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface GetMeetupsResponse {
  getMeetups: AVMeetup[];
}

export interface GetMeetupsVariables {
  filter?: FilterOptionsInput;
}
