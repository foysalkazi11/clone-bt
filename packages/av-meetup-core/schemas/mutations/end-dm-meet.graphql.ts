// graphql/mutations.ts
import { gql } from "@apollo/client";

export const END_DM_MEET = gql`
  mutation EndDMMeet(
    $meetupId: String!
    $callerId: String!
    $receiverId: String!
  ) {
    endDMMeet(meetupId: $meetupId, callerId: $callerId, receiverId: $receiverId)
  }
`;

export type EndDMMeetArgs = {
  meetupId: string;
  callerId: string;
  receiverId: string;
};
