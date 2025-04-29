import { gql } from "@apollo/client";

export const HOLD_DIRECT_CALL = gql`
  mutation HoldDirectCall(
    $callId: String!
    $userId: String!
    $otherUserId: String!
  ) {
    holdCall(callId: $callId, userId: $userId, otherUserId: $otherUserId)
  }
`;

export type HoldDirectCallArgs = {
  callId: string;
  otherUserId: string;
  userId: string;
};
