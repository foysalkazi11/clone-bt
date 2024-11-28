import { gql } from "@apollo/client/core";
import { AVMeetup } from "@av-meetup-core/types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const EXIT_FOR_ALL = gql(`
  mutation ExitForAll($meetupId: String!) {
    exitForAll(meetupId: $meetupId) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface ExitForAllResponse {
  exitForAll: AVMeetup;
}

export interface ExitForAllVariables {
  meetupId: string;
}
