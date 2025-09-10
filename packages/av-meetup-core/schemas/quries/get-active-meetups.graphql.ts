import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_ACTIVE_MEETUPS = gql`
  query GetActiveMeetups($spaceId: String, $roomId: String, $getTodaysMeetup: Boolean) {
    getActiveMeetups(spaceId: $spaceId, roomId: $roomId, getTodaysMeetup: $getTodaysMeetup) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface GetActiveMeetupsResponse {
  getActiveMeetups: AVMeetup[];
}
