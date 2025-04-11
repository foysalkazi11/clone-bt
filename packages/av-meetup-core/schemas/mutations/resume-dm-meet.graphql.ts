// graphql/mutations.ts
import { gql } from "@apollo/client";

export const RESUME_DM_MEET = gql`
  mutation ResumeDMMeet(
    $meetupId: String!
  ) {
    resumeDmMeet(
      meetupId: $meetupId
    )
  }
`;

export type ResumeDMMeetArgs = {
  meetupId: string;
};
