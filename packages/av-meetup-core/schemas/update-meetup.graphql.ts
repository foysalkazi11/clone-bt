import { gql } from "@apollo/client/core";
import { AVMeetup, MeetupUpdateInput } from "../types";

export const UPDATE_MEETUP = gql(`
  mutation UpdateMeetup($data: UpdateMeetupInput!) {
      updateMeetup(data: $data) {
        id
        title
        description
      }
    }
`);

export interface UpdateMeetupResponse {
  updateMeetup: AVMeetup;
}

export interface UpdateMeetupVariables {
  data: MeetupUpdateInput;
}
