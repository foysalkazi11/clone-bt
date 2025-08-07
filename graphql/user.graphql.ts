import { User } from "./../partials/atoms/Forms/textfield/Textfield.stories";
import { gql } from "@type/gql";

export const GET_USER = gql(`
  query User($userId: String) {
    getUserInfo(userId: $userId) {
      _id
      displayName
      email
      firstName
      image
      lastName
      role
      location
      description
      timeZone
      postCount
      phoneNumber
      title
      isInMeet
    }
  }
`);

export const CHECK_USER_EXISTENCE = gql(`
  query IdentifyUser($input: CheckUserExistenceInput!) {
    checkUserExistence(input: $input)
  }
`);

export const UPDATE_USER = gql(`
  mutation UpdateUser($input: EditUser!) {
    updateUser(input: $input)
  }
`);

export const INVITE_USER = gql(`
  mutation CreateInvite($input: [NewInviteInput!]!) {
    createNewInvite(input: $input)
  }
`);
export const INVITE_SUPERVISOR = gql(`
 mutation CreateSupervisorInvite($input: [NewInviteInput!]!) {
  createSupervisorInvite(input: $input)
}
`);

export const CREATE_USER = gql(`
  mutation CreateTenantUser($input: CreateUserInput!) {
    createNewUser(input: $input)
  }
`);

export const GET_SPACE_ROLE = gql(`
  query SpaceRole($spaceId: String!) {
    getMySpaceRole(spaceId: $spaceId)
  }
`);

export const REMOVE_USERS = gql(`
mutation RemoveUsers($input: RemoveUsersInput!) {
  removeUsers(input: $input)
}
`);

export const GET_USER_NAME = gql(`
  query UserName($userId: String) {
    getUserInfo(userId: $userId) {
      firstName
      lastName
    }
  }
`);

gql(`
  fragment ThreadFlow on ThreadSetting {
    email
    feedFlow
    notification
  }

  fragment SoundSettings on soundSetting {
    sound {
      _id
      soundName
      url
      soundType
    }
    isTurnedOn
    soundPercentage
  }

  fragment SettingAccess on SettingsAccessControlType {
    access
    dashboard
    market
    monetize
    participant
    profile
    root
    blogs
    spaces
  }
  fragment SpaceAccess on SpacesAccessControlType {
    mySpace
    root
    spaceHub
    recommendedSpaces
  }
  fragment LibraryAccess on  LibraryAccessControlType {
     apps
     canSendAdminMessage
     directMessages
        directMessages
        meetups {
          call
          meet
          meetNow
          meeting
          permalink
          root
        }
        participants
        rooms
        shelves {
          media
          root
          shelves
        }
        shareScreen
        whisper
        stream {
          comments
          content
          mentions
          messages
          root
          savedItems
        }
        toolBox {
          board
          notes
          posts
          root
          tasks
    }
}
 
`);

export const GET_SOUND_SETTINGS = gql(`
  query UserProfile {
    getControlSetting(spaceId: "home") {
      soundControlSettings {
        direct_message {
          sound {
            url
          }
          isTurnedOn
          soundPercentage
        }
        direct_meet {
          sound {
            url
          }
          isTurnedOn
          soundPercentage
        }
        meet_now {
          sound {
            url
          }
          isTurnedOn
          soundPercentage
        }
        meetings {
          sound {
            url
          }
          isTurnedOn
          soundPercentage
        }
      }
      quietHours {
        from
        to
      }
    }
  }
`);

export const GET_USER_NOTIFICATION_SETTINGS = gql(`
  query UserNotificationSetting {
    getControlSetting(spaceId: "home") {
      notificationControlSetting{
        activityUpdates
        systemAlerts
        remainders
        promotional
      }
      streamControlSetting {
        streams {
          ...ThreadFlow
        }
        comments {
          ...ThreadFlow
        }
        meetups {
          ...ThreadFlow
        }
      }
      soundControlSettings {
        direct_message {
          ...SoundSettings
        }
        direct_meet {
          ...SoundSettings
        }
        meet_now {
          ...SoundSettings
        }
        meetings {
          ...SoundSettings
        }
      }
      quietHours{
        from
        to
      }
    }
  }
`);

export const GET_RINGTONES = gql(`
  query Ringtones {
    getAllNotificationsSounds {
      _id
      soundName
      url
      soundType
    }
  }
`);

export const SET_STREAM_FLOW = gql(`
  mutation SetStreamFlow($input: EditAStreamControlSetting!) {
    editAStreamControlSetting(input: $input) {
      __typename
    }
  }
`);

export const SET_SOUND_SETTINGS = gql(`
  mutation SetSoundSettings($input: EditASoundControlSetting) {
    editASoundControlSetting(input: $input) {
      __typename
    }
  }
`);

export const GET_USER_LIST = gql(`
  query GetAllUsers($input: GetAllMembersOfASpaceInput!) {
    getAllMembersOfASpace(input: $input) {
      users {
        member: userId {
          _id
          displayName
          firstName
          lastName
        }
      }
    }
  }
`);
export const GET_ALL_RECENT_AND_FAVORITE_USER_LIST = gql(`
query GetAllRecentAndFavoriteUsers($limit: Int) {
  getAllRecentAndFavoriteUsers(limit: $limit) {
    favoriteUsers {
      _id
      displayName
      email
      firstName
      image
      isInMeet
      lastName
    }
    recentUsers {
      _id
      displayName
      email
      firstName
      image
      isInMeet
      lastName
    }
  }
}
`);
export const LIST_RECENT_CONTRACTS = gql(`
query ListRecentContacts($input: RecentContactsInput!) {
  listRecentContacts(input: $input) {
    nextToken
    items {
      messageType
      createdAt
      senderInfo {
        _id
        displayName
        firstName
        lastName
        image
      }
      spaceInfo {
        _id
        slug
      }
      chatInfo {
        _id
      }
      meetInfo {
        _id
        meetId
        meetupType
      }
      roomInfo {
        _id
        slug
      }
      space
    }
  }
}
`);
export const GET_MY_ACCESS_INFO_GLOBAL =
  gql(`query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {
  getMyAccessInfoGlobal(input: $input) {
    entityAccess {
      library {
        ...LibraryAccess
      }
      settings {
        ...SettingAccess
      }
      spaces {
        ...SpaceAccess
      }
    }
    tenantAccess {
      hubAccess {
        library {
          ...LibraryAccess
        }
        settings {
          ...SettingAccess
        }
        spaces {
          ...SpaceAccess
        }
      }
      tenantSites
    }
  }
}`);
export const GET_ROLE_ACCESS_INFO_GLOBAL =
  gql(`query GetARoleAccessInfoGlobal($input: GetARoleAccessInput!) {
  getARoleAccessInfoGlobal(input: $input) {
    entityAccess {
      library {
        ...LibraryAccess
      }
      settings {
        ...SettingAccess
      }
      spaces {
        ...SpaceAccess
      }
    }
    tenantAccess {
      hubAccess {
        library {
          ...LibraryAccess
        }
        settings {
          ...SettingAccess
        }
        spaces {
          ...SpaceAccess
        }
      }
      tenantSites
    }
  }
}`);
export const UPDATE_ROLE_ACCESS_INFO_GLOBAL =
  gql(`mutation UpdateRoleAccessInfo($input: UpdateRoleAccessInput!) {
  updateRoleAccessInfo(input: $input) {
    entityAccess {
      library {
        ...LibraryAccess
      }
      settings {
        ...SettingAccess
      }
      spaces {
        ...SpaceAccess
      }
    }
    tenantAccess {
      hubAccess {
        library {
          ...LibraryAccess
        }
        settings {
          ...SettingAccess
        }
        spaces {
          ...SpaceAccess
        }
      }
      tenantSites
    }
  }
}`);
export const GET_USER_ROLE_LIST =
  gql(`query GetRoleList($input: GetMyAccessInfoInput!) {
  getRoleList(input: $input)
}`);

export const GET_SUPERVISOR_LIST =
  gql(`query GetAllSupervisors($input: GetAllSupervisor!) {
  getAllSupervisors(input: $input) {
    total
    users {
      _id
      displayName
      email
      firstName
      image
      isSupervisor
      lastName
      phoneNumber
      role
    }
  }
}`);

export const GET_ADMIN_ROLE_SETTINGS =
  gql(`query GetAdminRoleSettings($input: GetAdminRoleSettings!) {
  getAdminRoleSettings(input: $input) {
    alias
    profilePicture
  }
}`);

export const UPDATE_ADMIN_ROLE_SETTINGS =
  gql(`mutation UpdateAdminSettings($input: UpdateAdminSettings!) {
  updateAdminSettings(input: $input) {
    alias
    profilePicture
  }
}`);
