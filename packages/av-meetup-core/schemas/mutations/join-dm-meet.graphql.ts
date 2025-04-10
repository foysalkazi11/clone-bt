// graphql/mutations.ts
import { gql } from "@apollo/client";

export const JOIN_DM_MEET = gql`
  mutation JoinDMMeet(
    $meetupId: String!
    $userId: String!
  ) {
    joinDMMeet(
      meetupId: $meetupId
      userId: $userId
    )
  }
`;

export type JoinDMMeetArgs = {
  meetupId: string;
  userId: string;
};
