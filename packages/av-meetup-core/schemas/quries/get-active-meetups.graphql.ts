import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

// Define the query without any variables
export const GET_ACTIVE_MEETUPS = gql`
  query GetActiveMeetups {
    getActiveMeetups {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface GetActiveMeetupsResponse {
  getActiveMeetups: AVMeetup[];
}
