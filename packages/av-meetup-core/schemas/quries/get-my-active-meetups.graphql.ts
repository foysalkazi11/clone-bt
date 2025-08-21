import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_MY_ACTIVE_MEETUPS = gql`
  query GetMyActiveMeetups($spaceId: String, $roomId: String) {
    getMyActiveMeetups(spaceId: $spaceId, roomId: $roomId) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface GetMyActiveMeetupsResponse {
  getMyActiveMeetups: AVMeetup[];
}
