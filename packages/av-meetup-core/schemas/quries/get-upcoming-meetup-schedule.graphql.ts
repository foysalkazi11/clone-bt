import { gql } from "@apollo/client/core";
import { UpcomingMeetupSchedule } from "../../types";

export const GET_UPCOMING_MEETUP_SCHEDULE = gql(`
 query GetUpcomingMeetupSchedule($id: String!) {
      getUpcomingMeetingSchedule(id: $id) {
        id
        startTime
        duration
      }
    }
`);

export interface GetMeetupScheduleResponse {
  getUpcomingMeetingSchedule: UpcomingMeetupSchedule;
}

export interface GetMeetupScheduleVariables {
  id: string;
}
