import { gql } from "@type/gql";

export const CREATE_NEW_MEET_FOR_STREAM = gql(`
  mutation CreateNewMeetForStream($input: MeetForStreamInput!) {
  createNewMeetForStream(input: $input)
}   
`);

export const EDIT_A_MEET_FOR_STREAM = gql(`
  mutation EditAMeetForStream($input: EditMeetStreamInput!) {
  editAMeetForStream(input: $input)
} 
`);

export const REMOVE_A_MEET_FOR_STREAM = gql(`
  mutation RemoveAMeetForStream($meetId: String!) {
  removeAMeetForStream(meetId: $meetId)
}
`);
