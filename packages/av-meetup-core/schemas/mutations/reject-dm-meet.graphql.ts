// graphql/mutations.ts
import { gql } from "@apollo/client";

export const REJECT_DM_MEET = gql`
  mutation RejectDMMeet(
    $meetupId: String!
    $receiverId: String!
    $reason: String!
  ) {
    rejectDMMeet(
      meetupId: $meetupId
      receiverId: $receiverId
      reason: $reason
    )
  }
`;

export type RejectDMMeetArgs = {
  meetupId: string;
  receiverId: string;
  reason: string;
};
