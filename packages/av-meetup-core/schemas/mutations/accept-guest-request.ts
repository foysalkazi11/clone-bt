import { gql } from "@apollo/client/core";
import { AcceptGuestRequestTypes, AVMeetupSession } from "../../types";
import { AV_MEETUP_SESSION_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const ACCEPT_GUEST_JOIN_REQUEST = gql(`
   mutation AcceptGuestJoinRequest($data: GuestRequestAcceptDto!) {
      acceptGuestRequest(data: $data) {
        ${AV_MEETUP_SESSION_GQL_SCHEMA}
      }
    }
`);

export interface AcceptGuestJoinRequestResponse {
  acceptGuestRequest: AVMeetupSession;
}

export interface AcceptGuestJoinRequestVariables {
  data: AcceptGuestRequestTypes;
}
