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
