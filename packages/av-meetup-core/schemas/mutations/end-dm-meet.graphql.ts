// graphql/mutations.ts
import { gql } from "@apollo/client";

export const END_DM_MEET = gql`
  mutation EndDMMeet(
    $meetupId: String!
    $initiatorId: String!
    $receiverId: String!
  ) {
    endDmMeet(
      meetupId: $meetupId
      initiatorId: $initiatorId
      receiverId: $receiverId
    )
  }
`;

export type EndDMMeetArgs = {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
};
