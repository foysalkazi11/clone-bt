// graphql/mutations.ts
import { gql } from "@apollo/client";

export const DM_MEET_JOIN_SOON = gql`
  mutation DMMeetJoinSoon($meetupId: String!, $userId: String!, $delayMinutes: Int!) {
    dmMeetJoinSoon(meetupId: $meetupId, userId: $userId, delayMinutes: $delayMinutes)
  }
`;

export type DMMeetJoinSoonArgs = {
  meetupId: string;
  userId: string;
  delayMinutes: number;
};
