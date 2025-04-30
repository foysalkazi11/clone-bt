// graphql/mutations.ts
import { gql } from "@apollo/client";

export const ACCEPT_DM_MEET = gql`
  mutation AcceptDMMeet(
    $meetupId: String!
    $initiatorId: String!
    $receiverId: String!
  ) {
    onMeetAccepted(
      meetupId: $meetupId
      initiatorId: $initiatorId
      receiverId: $receiverId
    )
  }
`;

export type AcceptDMMeetArgs = {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
};
