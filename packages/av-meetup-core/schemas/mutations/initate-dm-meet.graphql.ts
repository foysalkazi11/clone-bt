// import { gql } from "@apollo/client";
import { AVParticipant } from "@av-meetup-core/types";
// export const INITIATE_DM_MEET = gql`
//   mutation InitiateDMMeet(
//     $meetupId: String!
//     $initiatorId: String!
//     $receiverId: String!
//   ) {
//     initiateDMMeet(
//       meetupId: $meetupId
//       initiatorId: $initiatorId
//       receiverId: $receiverId
//     )
//   }
// `;

export type InitiateDMMeetArgs = {
  meetupId: string;
  initiatorId: AVParticipant;
  receiverId: AVParticipant;
};
