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
export const GET_A_SCHEDULE_MEETUP_INVITE_LIST = gql(`
 query GetAScheduleMeetupInviteList($meetId: String!) {
  getAMeetInfo(meetId: $meetId) {
    _id
		meetId
		meetupType
		scheduleMeetMembers{
			userId{
				_id
				email
				description
				firstName
				lastName
				image
				displayName
				role
			}
			email
			meetingJoinStatus
			messageSeen
			createdAt
		}
    scheduleMemberAcceptanceChart {
      MAYBE
      NO
      WAITING
      YES
      invited
    }
     shelfVersions {
       _id
      archiveInfo {
        _id
      archiveName
      archiveType
        defaultMediaAccess
        description
        viewOnly
        source
        sourceFrom
      }
      settings {
        archiveAccess
      }
    }
  }
}
`);

export const GET_A_SCHEDULE_MEETUP_DETAILS_VIEW = gql(`
 query GetAScheduleMeetupDetailsView($meetId: String!) {
  getAMeetInfo(meetId: $meetId) {
    _id
		meetId
		meetupType
    name
    description
     createdBy {
      _id
      displayName
      image
      firstName
      lastName
    }
      scheduleMessageSetting {
      date
      time
      duration
      recurring
      weekdays
      durationUnit
      endDate
    }
		scheduleMeetMembers{
			userId{
				_id
				email
				description
				firstName
				lastName
				image
				displayName
				role
			}
			email
			meetingJoinStatus
			messageSeen
			createdAt
		}
    scheduleMemberAcceptanceChart {
      invited
    }
    meetStatus
    isJoinable
  }
}
`);

export const CREATE_MEET_INVITE = gql(`
 mutation CreateMeetInvite($input: CreateMeetInviteInput!) {
  createMeetInvite(input: $input) {
		_id
		slug
		meetId
		scheduleMeetMembers {
			userId{
				_id
				email
				description
				firstName
				lastName
				image
				displayName
				role
			}
			email
			meetingJoinStatus
			messageSeen
			createdAt
  }
		scheduleMemberAcceptanceChart {
			invited
			YES
			NO
			MAYBE
		}
	}
}
`);
export const GET_A_MEETUP_INFO_GLOBAL = gql(`
query GetAMeetInfoGlobal($input: MeetInfoGlobalInput!) {
  getAMeetInfoGlobal(input: $input) {
    description
    name
    scheduleMeetMembers {
      meetingJoinStatus
      userId {
        _id
        email
      }
    }
     scheduleMessageSetting {
      date
      time
      duration
      durationUnit
    }
  }
}
`);

export const UPDATE_USER_MEETING_JOIN_STATUS = gql(`
mutation UpdateUserMeetingJoinStatus($input: MeetInfoGlobalInput!) {
  updateUserMeetingJoinStatus(input: $input) {
    scheduleMeetMembers {
      meetingJoinStatus
    }
  }
}
`);

export const UPDATE_FIRSTNAME_AND_LASTNAME_OF_MEET_GUEST = gql(`
mutation UpdateFirstNameLastNameOfMeetGuest($input: UpdateFirstNameLastNameOfMeetGuest!) {
  updateFirstNameLastNameOfMeetGuest(input: $input) {
    _id
  }
}
`);

export const GET_A_MEET_INFO_BY_CODE = gql(`
query GetAMeetInfoByCode($code: String!) {
  getAMeetInfoByCode(code: $code) {
    url
    meetId
    description
    _id
    name
  }
}
`);

export const GET_MEETUP_LIST = gql(`
query GetMeetUpList($input: GetMeetUpsInput!) {
  getMeetUpList(input: $input) {
    _id
      meetId
     startedTime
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
      messageId
      isJoinable
  }
}
`);

export const SEND_MESSAGES_TO_MEET_PARTICIPANTS = gql(`
mutation SendMessagesToMeetParticipants($input: CreateMeetInviteInput!) {
  sendMessagesToMeetParticipants(input: $input)
}
`);
export const GET_CHAT_ID_FOR_ADMIN_MESSAGE = gql(`
  query GetChatIdForAdminMessage($input: GetChatIdForAdminMessageInput!) {
    getChatIdForAdminMessage(input: $input) {
      chatId
      inviteId
    }
  }
  `);
export const ADD_NEW_PARTICIPANT_TO_DIRECT_MEET = gql(`
  mutation AddNewParticipantsToDirectMeet($input: AddNewParticipantsToDirectMeet!) {
  addNewParticipantsToDirectMeet(input: $input)
}
`);
export const ADD_NEW_PARTICIPANT_TO_MEET = gql(`
mutation AddNewParticipantsToMeet($input: AddNewParticipantsToMeet!) {
  addNewParticipantsToMeet(input: $input)
}
`);
export const SENT_MEET_ADMIN_MESSAGE = gql(`
mutation SendMeetAdminMessage($input: SendAdminMessageInput!) {
  sendMeetAdminMessage(input: $input)
}
`);
export const REMOVE_MEMBER_FROM_SCHEDULE_MEETING = gql(`
mutation RemoveMembersFromScheduleMeetup($input: MeetRemoveScheduleMember!) {
  removeMembersFromScheduleMeetup(input: $input) {
    _id
		slug
		meetId
		scheduleMeetMembers {
			userId{
				_id
				email
				description
				firstName
				lastName
				image
				displayName
				role
			}
			email
			meetingJoinStatus
			messageSeen
			createdAt
  }
		scheduleMemberAcceptanceChart {
			invited
			YES
			NO
			MAYBE
		}
  }
}
`);

export const GET_MEETUP_TODAY_ACCESS_STATUS = gql(`
query GetMeetAccessStatus($meetId: String) {
  getMeetAccessStatus(meetId: $meetId)
}
`);
export const GET_MEETUP_INFO_BY_SHORT_ID_GLOBAL = gql(`
query GetAMeetInfoByShortIdGlobal($shortId: String!) {
  getAMeetInfoByShortIdGlobal(shortId: $shortId) {
    meetId
    roomId
    spaceId
  }
}
`);
