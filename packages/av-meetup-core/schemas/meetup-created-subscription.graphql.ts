import { gql } from "@apollo/client/core";
import { AVMeetup } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const MEETUP_CREATED_SUBSCRIPTION = gql(`
  subscription MeetupCreated {
    meetupCreated {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface MeetupCreatedResponse {
  meetupCreated: AVMeetup;
}
