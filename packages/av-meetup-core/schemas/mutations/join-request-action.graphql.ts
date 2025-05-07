import { gql } from "@apollo/client/core";

export const JOIN_REQUEST_ACTION = gql(`
  mutation JoinRequestAction($id: String!, $spaceId: String!) {
    joinRequestAction(id: $id, spaceId: $spaceId)
  }
`);

export interface JoinRequestActionTypes {
  id: string;
  spaceId: string;
}

export interface JoinRequestActionResponse {
  joinRequestAction: string;
}

export interface JoinRequestActionVariables {
  id: string;
  spaceId: string;
}
