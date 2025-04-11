import { gql } from "@apollo/client";

export const HOLD_CALL = gql`
  mutation HoldCall($callId: String!, $userId: String!) {
    holdCall(callId: $callId, userId: $userId)
  }
`;

export type HoldCallArgs = {
  callId: string;
  userId: string;
};
