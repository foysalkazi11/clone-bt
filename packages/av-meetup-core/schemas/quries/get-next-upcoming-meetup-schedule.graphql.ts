import { gql } from "@apollo/client/core";
import {
  NextUpcomingMeetingScheduleInput,
  UpcomingMeetupSchedule,
} from "../../types";

export const GET_NEXT_UPCOMING_MEETUP_SCHEDULE = gql(`
 query GetNextUpcomingMeetupSchedule($filter: NextUpcomingMeetingScheduleInput!) {
      getNextUpcomingMeetingSchedule(filter: $filter) {
        id
        startTime
        duration
      }
    }
`);

export interface GetNextMeetupScheduleResponse {
  getNextUpcomingMeetingSchedule: UpcomingMeetupSchedule;
}

export interface GetNextMeetupScheduleVariables {
  filter: NextUpcomingMeetingScheduleInput;
}
