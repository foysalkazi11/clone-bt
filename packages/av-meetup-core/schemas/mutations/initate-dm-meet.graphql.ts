import { gql } from "@apollo/client";

export const INITIATE_DM_MEET = gql`
  mutation InitiateDMMeet(
    $meetupId: String!
    $initiatorId: String!
    $receiverId: String!
  ) {
    initiateDMMeet(
      meetupId: $meetupId
      initiatorId: $initiatorId
      receiverId: $receiverId
    )
  }
`;

export type InitiateDMMeetArgs = {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
};
