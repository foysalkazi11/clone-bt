import { gql } from "@apollo/client/core";
import { AVMeetup } from "../../types";
import { UPCOMING_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_UPCOMING_MEETUPS = gql`
  query GetUpcomingMeetups($spaceId: String, $page: Int, $limit: Int) {
    getUpcomingMeetups(spaceId: $spaceId, page: $page, limit: $limit) {
      data {
        ${UPCOMING_MEETUP_GQL_SCHEMA}
      }
      meta {
        total,
        page,
        limit,
        pages,
      },
    }
  }
`;

export interface GetUpcomingMeetupsResponse {
  getUpcomingMeetups: {
    data: AVMeetup[];
    meta: {
      total: number;
      page: number;
      limit: number;
      pages: number;
    };
  };
}
