// graphql/mutations.ts
import { gql } from "@apollo/client";

export const END_DIRECT_CALL = gql`
  mutation EndDirectCall(
    $callId: String!
    $callerId: String!
    $receiverId: String!
  ) {
    endDirectCall(callId: $callId, callerId: $callerId, receiverId: $receiverId)
  }
`;

export type EndDirectCallArgs = {
  callId: string;
  callerId: string;
  receiverId: string;
};

export const HANGUP_DIRECT_CALL = gql`
    mutation EndDirectCall(
        $callId: String!
        $callerId: String!
        $receiverId: String!
    ) {
        hangup(callId: $callId, userId: $callerId, otherUserId: $receiverId)
    }
`;

export type HangupDirectCallArgs = {
  callId: string;
  callerId: string;
  receiverId: string;
};

