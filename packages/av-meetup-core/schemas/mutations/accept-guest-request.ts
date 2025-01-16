import { gql } from "@apollo/client/core";
import { AcceptGuestRequestTypes, ResponseMessageDto } from "../../types";
import { AV_RESPONSE_MESSAGE_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const ACCEPT_GUEST_JOIN_REQUEST = gql(`
   mutation AcceptGuestJoinRequest($data: GuestRequestAcceptDto!) {
      acceptGuestRequest(data: $data) {
        ${AV_RESPONSE_MESSAGE_GQL_SCHEMA}
      }
    }
`);

export interface AcceptGuestJoinRequestResponse {
  acceptGuestRequest: ResponseMessageDto;
}

export interface AcceptGuestJoinRequestVariables {
  data: AcceptGuestRequestTypes;
}
