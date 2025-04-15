import { gql } from "@apollo/client/core";
import { AV_MEETUP_SESSION_GQL_SCHEMA } from "@av-meetup-core/schemas/general";
import { AVMeetupSession } from "../../types"; // adjust the path if needed

export const GET_ALL_SESSIONS = gql(`
  query getAllSessions($sessionId: String) {
    getAllSessions(sessionId: $sessionId) {
      ${AV_MEETUP_SESSION_GQL_SCHEMA}
    }
  }
`);

export interface GetAllSessionsResponse {
  getAllSessions: AVMeetupSession[];
}

export interface GetAllSessionsVariables {
  sessionId?: string;
}
