import { gql } from "@apollo/client/core";

export const DENY_JOIN_REQUEST = gql(`
  mutation DenyJoinRequest($id: String!, $spaceId: String!) {
    denyJoinRequest(id: $id, spaceId: $spaceId)
  }
`);

export interface DenyJoinRequestTypes {
  id: string;
  spaceId: string;
}

export interface DenyJoinRequestResponse {
  denyJoinRequest: string;
}

export interface DenyJoinRequestVariables {
  id: string;
  spaceId: string;
}
