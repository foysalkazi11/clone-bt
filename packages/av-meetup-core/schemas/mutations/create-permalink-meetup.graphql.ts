import { gql } from "@apollo/client";
import { AV_MEETUP_GQL_SCHEMA } from "../general";
import { AVMeetup, CreatePermaLinkDto } from "@av-meetup-core/types";

export const CREATE_PERMALINK_MEETUP = gql`
  mutation CreatePermaLinkMeetup($data: CreatePermaLinkDto!) {
    createPermaLinkMeetup(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`;

export interface CreatePermaLinkMeetupResponse {
  createPermaLinkMeetup: AVMeetup;
}

export interface CreatePermaLinkMeetupVariables {
  data: CreatePermaLinkDto;
}
