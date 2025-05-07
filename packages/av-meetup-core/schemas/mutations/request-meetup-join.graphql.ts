import { gql } from "@apollo/client/core";

export const REQUEST_MEETUP_JOIN = gql(`
  mutation RequestMeetupJoin($id: String!, $spaceId: String!) {
    requestMeetupJoin(id: $id, spaceId: $spaceId)
  }
`);

export interface RequestMeetupJoinTypes {
  id: string;
  spaceId: string;
}

export interface RequestMeetupJoinResponse {
  requestMeetupJoin: string;
}

export interface RequestMeetupJoinVariables {
  id: string;
  spaceId: string;
}
