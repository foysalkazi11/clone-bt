// graphql/mutations.ts
import { gql } from "@apollo/client";

export const REJECT_DM_MEET = gql`
  mutation RejectDMMeet(
    $meetupId: String!
    $receiverId: String!
    $initiatorId: String!
  ) {
    rejectDmMeet(
      meetupId: $meetupId
      receiverId: $receiverId
      initiatorId: $initiatorId
    )
  }
`;

export type RejectDMMeetArgs = {
  meetupId: string;
  receiverId: string;
  initiatorId: string;
};
