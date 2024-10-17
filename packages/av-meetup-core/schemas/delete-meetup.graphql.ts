import { gql } from "@apollo/client/core";
import { AVMeetup } from "../types";

export const DELETE_MEETUP = gql(`
  mutation DeleteMeetup($id: String!) {
      deleteMeetup(id: $id) {
        id
        title
      }
    }
`);

export interface DeleteMeetupResponse {
  deleteMeetup: AVMeetup;
}

export interface DeleteMeetupVariables {
  id: string;
}
