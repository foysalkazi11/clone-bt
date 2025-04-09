// graphql/mutations.ts
import { gql } from "@apollo/client";

export const JOIN_SOON = gql`
  mutation JoinSoon($callId: String!, $userId: String!, $delayMinutes: Int!) {
    joinSoon(callId: $callId, userId: $userId, delayMinutes: $delayMinutes)
  }
`;

export type JoinSoonArgs = {
  callId: string;
  userId: string;
  delayMinutes: number;
};
