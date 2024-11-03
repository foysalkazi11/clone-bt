import { gql } from "@type/gql";

gql(`
  fragment MessageFragmentMeetup on Message {
      _id
    space
    content
    createdAt
    mediaId
    blogId
    senderId
    chatId
    senderInfo {
      _id
      displayName
      firstName
      lastName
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
        firstName
      lastName
      }
    }
   
    mediaInfo {
      _id
      name
    }
    tenantId
    receiverId
  }
  fragment MessageMeetup on Message {
    ...MessageFragmentMeetup
    replies {
      ...MessageFragmentMeetup
    }
  }
`);

export const CREATE_NEW_MEET_FOR_STREAM = gql(`
 mutation CreateNewMeetForStream($input: MeetForStreamInput!) {
  createNewMeetForStream(input: $input) {
    ...MessageMeetup
   
  }
}   
`);

export const SUBSCRIBE_CREATE_NEW_MEETUP = gql(`
  subscription OnCreateNewMeetup($space: String, $room: String, $tenantId: String) {
  onCreateNewMeetup(space: $space, room: $room, tenantId: $tenantId) {
      ...MessageMeetup
    }
  }
`);

export const EDIT_A_MEET_FOR_STREAM = gql(`
  mutation EditAMeetForStream($input: EditMeetStreamInput!) {
  editAMeetForStream(input: $input){
  ...MessageMeetup
  }
} 
`);

export const REMOVE_A_MEET_FOR_STREAM = gql(`
  mutation RemoveAMeetForStream($meetId: String!) {
  removeAMeetForStream(meetId: $meetId)
}
`);
