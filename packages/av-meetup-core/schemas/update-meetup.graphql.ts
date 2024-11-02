import { gql } from "@apollo/client/core";
import { AVMeetup, MeetupUpdateInput } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const UPDATE_MEETUP = gql(`
  mutation UpdateMeetup($data: UpdateMeetupInput!) {
      updateMeetup(data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface UpdateMeetupResponse {
  updateMeetup: AVMeetup;
}

export interface UpdateMeetupVariables {
  data: MeetupUpdateInput;
}
