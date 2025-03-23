import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_TODAY_MEETUPS = gql(`
  query getTodayMeetups {
      getTodayMeetups {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface GetTodayMeetupsResponse {
    getTodayMeetups: AVMeetup[];
}
