import { gql } from "@apollo/client/core";
import { AVMeetupSession, AVPermissions } from "../../types";
import {
  AV_MEETUP_PERMISSIONS_GQL_SCHEMA,
  AV_MEETUP_SESSION_GQL_SCHEMA,
} from "@av-meetup-core/schemas/general";

export const JOIN_MEETUP_AS_GUEST = gql(`
  mutation JoinMeetupAsGuest($data: GuestJoinMeetupInput!) {
    joinMeetupAsGuest(data: $data) {
      tokenResponse {
        token
        serverUri
      }
      session {
      ${AV_MEETUP_SESSION_GQL_SCHEMA}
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

export interface JoinMeetupGuestResponse {
  joinMeetupAsGuest: {
    tokenResponse: {
      serverUri: string;
      token: string;
    };
    permissions: AVPermissions;
    session: AVMeetupSession;
    time?: {
      startTime?: Date;
      endTime?: Date;
    };
  };
}

export interface GuestJoinMeetupInput {
  email: string;
  id?: string;
  passcode: string;
}
export interface JoinMeetupGuestVariables {
  data: GuestJoinMeetupInput;
}
