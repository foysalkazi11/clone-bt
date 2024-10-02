import { gql } from "@type/gql";

export const CREATE_NEW_MEET_FOR_STREAM = gql(`
 mutation CreateNewMeetForStream($input: MeetForStreamInput!) {
  createNewMeetForStream(input: $input) {
      _id
    space
    content
    createdAt
    mediaId
    blogId
    senderId
    senderInfo {
      _id
      displayName
    }
  
    parentId
    isPinned
    totalReplies
   
    spaceInfo {
      slug
      name
      spaceType
    }
    roomInfo {
      name
      slug
    }
     meetInfo {
      meetId
      participants {
        _id
        displayName
        firstName
        image
        lastName
      }
      description
      name
      meetupType
      meetStatus
      meetNowEndTime
      slug
      createdAt
      _id
    }
    replySiblingParentId {
      senderInfo {
        displayName
      }
    }
   
    mediaInfo {
      _id
      name
    }
    tenantId
   
  }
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
