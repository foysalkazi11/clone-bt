import { gql } from "@apollo/client/core";
import { GuestRequestActionTypes, ResponseMessageDto } from "../../types";
import { AV_RESPONSE_MESSAGE_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GUEST_REQUEST_ACTION = gql(`
   mutation GuestRequestAction($data: GuestRequestActionDto!) {
      guestRequestAction(data: $data) {
        ${AV_RESPONSE_MESSAGE_GQL_SCHEMA}
      }
    }
`);

export interface GuestRequestActionResponse {
  guestRequestAction: ResponseMessageDto;
}

export interface GuestRequestActionVariables {
  data: GuestRequestActionTypes;
}
