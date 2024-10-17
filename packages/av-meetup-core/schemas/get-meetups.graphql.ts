import { gql } from "@apollo/client/core";
import { AVMeetup, FilterOptionsInput } from "../types";

export const GET_MEETUPS = gql(`
  query GetMeetups($filter: FilterOptionsInput) {
      getMeetups(filter: $filter) {
        id
        type
        title
        creatorId
        description
        participants {
          bigTopaId
          email
          role 
        }
      }
    }
`);

export interface GetMeetupsResponse {
  getMeetups: AVMeetup[];
}

export interface GetMeetupsVariables {
  filter?: FilterOptionsInput;
}
