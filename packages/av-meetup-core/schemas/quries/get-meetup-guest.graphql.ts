import { gql } from "@apollo/client/core";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";
import { AVMeetup, GetGuestMeetupInput } from "@av-meetup-core/types";

export const GET_GUEST_MEETUP = gql(`
 query GetGuestMeetup($data: GuestMeetupInput!) {
      getGuestMeetup(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface GetGuestMeetupResponse {
  getGuestMeetup: AVMeetup;
}

export interface GetGuestMeetupVariables {
  data: GetGuestMeetupInput;
}
