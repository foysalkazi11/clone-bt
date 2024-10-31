import { gql } from "@apollo/client/core";
import { AVMeetup, ChangeLayoutInput } from "@av-meetup-core/types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const CHANGE_LAYOUT = gql(`
  mutation ChangeLayout($data: ChangeLayoutDto!) {
    changeLayout(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface ChangeLayoutResponse {
  changeLayout: AVMeetup;
}

export interface ChangeLayoutVariables {
  data: ChangeLayoutInput;
}
