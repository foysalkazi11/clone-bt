import { gql } from "@apollo/client/core";
import { AVMeetup, ChangeLayoutInput } from "@av-meetup-core/types";

export const CHANGE_LAYOUT = gql(`
  mutation ChangeLayout($data: ChangeLayoutDto!) {
    changeLayout(data: $data) {
      title
    }
  }
`);

export interface ChangeLayoutResponse {
  changeLayout: AVMeetup;
}

export interface ChangeLayoutVariables {
  data: ChangeLayoutInput;
}
