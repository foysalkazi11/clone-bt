// graphql/mutations.ts
import { gql } from "@apollo/client";

export const DM_MEET_JOIN_SOON = gql`
  mutation dmMeetJoinSoon(
    $callId: String!
    $userId: String!
    $delayMinutes: Int!
  ) {
    dmMeetJoinSoon(
      callId: $callId
      userId: $userId
      delayMinutes: $delayMinutes
    )
  }
`;

export type DMMeetJoinSoonArgs = {
  callId: string;
  userId: string;
  delayMinutes: number;
};
