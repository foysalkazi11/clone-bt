import { gql } from "@apollo/client";

export const HOLD_DIRECT_CALL = gql`
  mutation HoldDirectCall($callId: String!, $userId: String!) {
    holdCall(callId: $callId, userId: $userId)
  }
`;

export type HoldDirectCallArgs = {
  callId: string;
  userId: string;
};
