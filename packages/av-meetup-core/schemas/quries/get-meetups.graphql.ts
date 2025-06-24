import { gql } from "@apollo/client/core";
import { AVMeetup, FilterOptionsInput } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_MEETUPS = gql(`
  query GetMeetups($filter: FilterOptionsInput) {
      getMeetups(filter: $filter) {
      totalMeetup
      items {
        ${AV_MEETUP_GQL_SCHEMA}
      }
      }
    }
`);

export interface GetMeetupsResponse {
  getMeetups: {
    totalMeetup: number;
    items: AVMeetup[];
  };
}

export interface GetMeetupsVariables {
  filter?: FilterOptionsInput;
}
