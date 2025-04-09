// graphql/mutations.ts
import { gql } from "@apollo/client";

export const REJECT_DIRECT_CALL = gql`
  mutation RejectDirectCall(
    $callId: String!
    $receiverId: String!
    $callerId: String!
  ) {
    rejectDirectCall(
      callId: $callId
      receiverId: $receiverId
      callerId: $callerId
    )
  }
`;

export type RejectDirectCallArgs = {
  callId: string;
  receiverId: string;
  callerId: string;
};
