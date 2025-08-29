import { gql } from "@apollo/client/core";
import { AVMeetup, MyActiveMeetupResponse } from "../../types";
import { GET_MY_ACTIVE_MEETUPS_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_MY_ACTIVE_MEETUPS = gql`
  query GetMyActiveMeetups($spaceId: String, $roomId: String) {
    getMyActiveMeetups(spaceId: $spaceId, roomId: $roomId) {
      ${GET_MY_ACTIVE_MEETUPS_GQL_SCHEMA}
    }
  }
`;

export interface GetMyActiveMeetupsResponse {
  getMyActiveMeetups: MyActiveMeetupResponse[];
}
