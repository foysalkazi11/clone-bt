// graphql/mutations.ts
import { gql } from "@apollo/client";

export const ACCEPT_DIRECT_CALL = gql`
  mutation AcceptDirectCall(
    $callId: String!
    $receiverId: String!
    $callerId: String!
  ) {
    acceptDirectCall(
      callId: $callId
      receiverId: $receiverId
      callerId: $callerId
    )
  }
`;

export type AcceptDirectCallArgs = {
  callId: string;
  receiverId: string;
  callerId: string;
};
