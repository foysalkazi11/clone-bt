import { gql } from "@apollo/client/core";
import { AVPermissions } from "../../types";
import { AV_MEETUP_PERMISSIONS_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const JOIN_PEEK = gql(`
  mutation JoinPeek($id: String!) {
    joinPeek(id: $id) {
      tokenResponse {
        token
        serverUri
      } 
       permissions {
        ${AV_MEETUP_PERMISSIONS_GQL_SCHEMA}
      }
    }
  }
`);

export interface JoinPeekResponse {
  joinPeek: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
  };
}

export interface JoinPeekVariables {
  id: string;
}
