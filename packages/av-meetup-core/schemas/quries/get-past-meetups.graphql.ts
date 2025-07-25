import { gql } from "@apollo/client/core";
import { PAST_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";
import { PastMeetup } from "@av-meetup-core/types";

export const GET_PAST_MEETUPS = gql(`
  query GetPastMeetups($spaceId: String, $page: Int, $limit: Int) {
    getPastMeetups(spaceId: $spaceId, page: $page, limit: $limit) {
      data {
        ${PAST_MEETUP_GQL_SCHEMA}
      }
      meta {
        total
        page
        limit
        pages
      }
    }
  }
`);

export interface GetPastMeetupsResponse {
  getPastMeetups: {
    data: PastMeetup[];
    meta: {
      total: number;
      page: number;
      limit: number;
      pages: number;
    };
  };
}

export interface GetPastMeetupsVariables {
  spaceId?: string;
  page?: number;
  limit?: number;
}
