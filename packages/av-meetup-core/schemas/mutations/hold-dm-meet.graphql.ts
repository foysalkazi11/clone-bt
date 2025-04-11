// graphql/mutations.ts
import { gql } from "@apollo/client";

export const HOLD_DM_MEET = gql`
  mutation HoldDMMeet($meetupId: String!, $userId: String!) {
    putDmMeetOnHold(meetupId: $meetupId, userId: $userId)
  }
`;

export type HoldDMMeetArgs = {
  meetupId: string;
  userId: string;
};
