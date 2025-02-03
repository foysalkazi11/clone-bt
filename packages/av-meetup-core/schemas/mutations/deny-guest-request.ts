import { gql } from "@apollo/client/core";
import { DenyGuestRequestTypes, ResponseMessageDto } from "../../types";
import { AV_RESPONSE_MESSAGE_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const DENY_GUEST_JOIN_REQUEST = gql(`
   mutation DenyGuestJoinRequest($data: GuestRequestDenyDto!) {
      denyGuestRequest(data: $data) {
        ${AV_RESPONSE_MESSAGE_GQL_SCHEMA}
      }
    }
`);

export interface DenyGuestJoinRequestResponse {
  denyGuestRequest: ResponseMessageDto;
}

export interface DenyGuestJoinRequestVariables {
  data: DenyGuestRequestTypes;
}
