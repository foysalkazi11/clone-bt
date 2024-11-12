import { gql } from "@apollo/client/core";
import { AVPermissions } from "../../types";
import { AV_MEETUP_PERMISSIONS_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const JOIN_MEETUP = gql(`
  mutation JoinMeetup($id: String!, $spaceId: String!) {
    joinMeetup(id: $id, spaceId: $spaceId) {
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

export interface JoinMeetupResponse {
  joinMeetup: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
  };
}

export interface JoinMeetupVariables {
  id: string;
  spaceId: string;
}
