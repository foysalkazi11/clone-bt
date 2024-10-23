import { gql } from "@apollo/client/core";
import { AVMeetup, CreateMeetupInput } from "../types";

export const CREATE_MEETUP = gql(`
  mutation CreateMeetup($data: CreateMeetupDto!) {
      createMeetup(data: $data) {
        id
        type
        title 
        creatorId
        description
        participants {
          bigTopaId
          email
          role
          displayName
          image
        }
      }
    }
`);

export interface CreateMeetupResponse {
  createMeetup: AVMeetup;
}

export interface CreateMeetupVariables {
  data: CreateMeetupInput;
}
