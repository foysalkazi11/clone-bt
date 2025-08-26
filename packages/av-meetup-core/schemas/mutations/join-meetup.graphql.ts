import { gql } from "@apollo/client/core";
import { AVMeetup, AVMeetupSession, AVPermissions } from "../../types";
import {
  AV_MEETUP_PERMISSIONS_GQL_SCHEMA,
  AV_MEETUP_SESSION_GQL_SCHEMA,
  AV_MEETUP_GQL_SCHEMA,
} from "@av-meetup-core/schemas/general";

export const JOIN_MEETUP = gql(`
  mutation JoinMeetup($id: String!, $spaceId: String!) {
    joinMeetup(id: $id, spaceId: $spaceId) {
      tokenResponse {
        token
        serverUri
      }
      session {
      ${AV_MEETUP_SESSION_GQL_SCHEMA}
      }
      meetup {
      ${AV_MEETUP_GQL_SCHEMA}
      }
      time { 
        startTime
        endTime
      }
       permissions {
        ${AV_MEETUP_PERMISSIONS_GQL_SCHEMA}
      }
    }
  }
`);

export const RE_JOIN_MEETUP = gql(`
  mutation ReJoinMeetup($id: String!, $spaceId: String!) {
    rejoinAMeetup(data: {id: $id, spaceId: $spaceId}) {
      success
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
    meetup: AVMeetup;
    session: AVMeetupSession;
    time?: {
      startTime?: Date;
      endTime?: Date;
    };
  };
}
export interface ReJoinMeetupResponse {
  rejoinAMeetup: {
    success: boolean;
  };
}

export interface JoinMeetupVariables {
  id: string;
  spaceId: string;
}
