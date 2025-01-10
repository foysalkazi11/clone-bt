import { gql } from "@apollo/client/core";
import { DenyGuestRequestTypes, AVMeetupSession } from "../../types";
import { AV_MEETUP_SESSION_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const DENY_GUEST_JOIN_REQUEST = gql(`
   mutation DenyGuestJoinRequest($data: GuestRequestDenyDto!) {
      denyGuestRequest(data: $data) {
        ${AV_MEETUP_SESSION_GQL_SCHEMA}
      }
    }
`);

export interface DenyGuestJoinRequestResponse {
  denyGuestRequest: AVMeetupSession;
}

export interface DenyGuestJoinRequestVariables {
  data: DenyGuestRequestTypes;
}
