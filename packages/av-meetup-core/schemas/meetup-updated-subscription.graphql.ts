import { gql } from "@apollo/client/core";
import { AVMeetup } from "../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const MEETUP_UPDATED_SUBSCRIPTION = gql(`
  subscription MeetupUpdated {
    meetupUpdated {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface MeetupUpdatedResponse {
  meetupUpdated: AVMeetup;
}
