import { gql } from "@apollo/client/core";

export const ACCEPT_JOIN_REQUEST = gql(`
  mutation AcceptJoinRequest($id: String!, $spaceId: String!) {
    acceptJoinRequest(id: $id, spaceId: $spaceId)
  }
`);

export interface AcceptJoinRequestTypes {
  id: string;
  spaceId: string;
}

export interface AcceptJoinRequestResponse {
  acceptJoinRequest: string;
}

export interface AcceptJoinRequestVariables {
  id: string;
  spaceId: string;
}
