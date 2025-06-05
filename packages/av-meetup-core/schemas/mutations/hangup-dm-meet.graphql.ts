// graphql/mutations.ts
import { gql } from "@apollo/client";

export const HANGUP_DM_MEET = gql`
  mutation HangupDMMeet(
    $meetupId: String!
    $initiatorId: String!
    $receiverId: String!
  ) {
    hangupDmMeet(
      meetupId: $meetupId
      initiatorId: $initiatorId
      receiverId: $receiverId
    )
  }
`;

export type HangupDMMeetArgs = {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
};
