import { gql } from "@apollo/client";
import { AV_MEETUP_GQL_SCHEMA } from "../general";
import { AVMeetup, CreateMeetupInput } from "@av-meetup-core/types";

export const CREATE_PERMALINK_MEETUP = gql`
  mutation CreatePermaLinkMeetup($data: CreateMeetupDto!) {
    createPermaLinkMeetup(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface createPermaLinkMeetupResponse {
  createPermaLinkMeetup: AVMeetup;
}

export interface createPermaLinkMeetupVariables {
  data: CreateMeetupInput;
}
