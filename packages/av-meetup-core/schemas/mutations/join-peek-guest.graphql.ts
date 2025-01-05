import { gql } from "@apollo/client/core";
import { AVPermissions } from "../../types";
import { AV_MEETUP_PERMISSIONS_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const JOIN_PEEK_AS_GUEST = gql(`
  mutation JoinPeekAsGuest($data: GuestJoinPeekInput!) {
    joinPeekAsGuest(data: $data) {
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

export interface JoinPeekGuestResponse {
  joinPeekAsGuest: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
  };
}

export interface GuestJoinPeekInput {
  email: string;
  id?: string;
  passcode: string;
}

export interface JoinPeekGuestVariables {
  data: GuestJoinPeekInput;
}
