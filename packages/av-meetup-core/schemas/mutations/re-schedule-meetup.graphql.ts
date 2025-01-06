import { gql } from "@apollo/client/core";
import { AVMeetup, MeetupUpdateInput } from "../../types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const RE_SCHEDULE_MEETUP = gql(`
  mutation ReScheduleMeetup($id: String!, $data: UpdateMeetupInput!) {
      reScheduleMeetup(id: $id,data: $data) {
        ${AV_MEETUP_GQL_SCHEMA}
      }
    }
`);

export interface ReScheduleMeetupResponse {
  reScheduleMeetup: AVMeetup;
}

export interface ReScheduleMeetupVariables {
  id: string;
  data: MeetupUpdateInput;
}
