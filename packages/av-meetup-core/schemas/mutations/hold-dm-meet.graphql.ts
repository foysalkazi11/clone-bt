import { gql } from "@apollo/client";

export const HOLD_DM_MEET = gql`
  mutation HoldDMMeet(
    $meetupId: String!
    $initiatorId: String!
    $receiverId: String!
  ) {
    onDmMeetHold(
      meetupId: $meetupId
      initiatorId: $initiatorId
      receiverId: $receiverId
    )
  }
`;

export type HoldDMMeetArgs = {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
};
