import { gql } from "@apollo/client";

export const INITIATE_DIRECT_CALL = gql`
  mutation InitiateDirectCall(
    $callId: String!
    $callerId: String!
    $receiverId: String!
  ) {
    initiateDirectCall(
      callId: $callId
      callerId: $callerId
      receiverId: $receiverId
    )
  }
`;

export type InitiateDirectCallArgs = {
  callId: string;
  callerId: string;
  receiverId: string;
};
