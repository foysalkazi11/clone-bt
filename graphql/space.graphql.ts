import { gql } from "@type";

export const SPACE_FRAGMENT = gql(`
  fragment Space on Space {
    _id
    name
    description
    slug
    banner: discoveryImage
    image: spaceImage {
      hash
      url
    }
    spaceType
    bannerOverlayEnabled
    bannerOverlayOpacity
    bannerOverlayDirection
    bannerTitleVisible
  }
`);

export const SPACE_DISCOVERY_FRAGMENT = gql(`
  fragment SpaceDiscovery on Space {
    _id
    name
    description
    slug
    image: spaceImage {
      hash
      url
    }
    hubSettingInfo {
      settings {
        spaceAccess
      }
    }
    spaceType
    members {
      email
    }
  }
`);

export const GET_SPACE_BY_ID = gql(`
  query Space($spaceId: String!) {
    getSpaceById(spaceId: $spaceId) {
      ...Space
      description
      accessStatus
      hubSettingInfo {
        settings {
          spaceAccess
          defaultCenterPanel
          profileVisibility {
            directMessage
            directMeet
            location
            isTurnedOn
            latestPostAndContent
          }
          participantAccess {
            creatingRoom
            invitingParticipants
            publishingPosts
            libraryCollection
          }
        }
      }
      meetupSolutions {
        broadCast
        meet
        meetings
        webinars
      }
      albumEnabled
    }
  }
`);
export const GET_A_SPACE_GLOBAL = gql(`
  query GetASpaceGlobal($input: GetASpaceByIdGlobalInput!) {
  getASpaceGlobal(input: $input) {
      ...Space
      description
      accessStatus
      hubSettingInfo {
        settings {
          spaceAccess
          defaultCenterPanel
          profileVisibility {
            directMessage
            directMeet
            location
            isTurnedOn
            latestPostAndContent
          }
          participantAccess {
            creatingRoom
            invitingParticipants
            publishingPosts
            libraryCollection
          }
        }
      }
      meetupSolutions {
        broadCast
        meet
        meetings
        webinars
      }
      albumEnabled
    }
  }
`);

export const GET_GLOBAL_SPACES = gql(`
  query GlobalSpaces($input: GetSpaceInput!) {
    getAllSpacesGlobal(input: $input) {
      spaces {
        ...SpaceDiscovery
      }
      total
    }
  }
`);

export const GET_ALL_SPACES = gql(`
  query GlobalUserSpaces($input: GetSpaceInput!) {
    getAllSpaces(input: $input) {
      spaces {
        ...SpaceDiscovery
      }
      total
    }
  }
`);
export const GET_ALL_RECENT_SPACES = gql(`
  query GetAllRecentSpaces($input: GetSpaceInput!) {
    getAllRecentEntities(input: $input) {
      total
      spaces: entities {
        _id
        name
        slug
        entityType
        spaceType
        image {
          hash
          url
        }
        memberCount
        room {
        slug
        name
        _id
      }
      space {
        _id
        slug
        name
        description
      }
      }
    }
  }
`);

export const UPDATE_LAST_SPACE_ACCESS = gql(`
  mutation UpdateLastSpaceAccess($spaceId: String!) {
  updateLastSpaceAccess(spaceId: $spaceId)
}
`);

export const GET_MY_SPACES = gql(`
  query MySpaces {
    getMySpaces {
      ...Space
      roomCount
      participantCount
    }
  }
`);

export const GET_MY_SPACE_COUNT = gql(`
  query MySpaceCount {
    getMySpacesCount
  }
`);

export const CREATE_SPACE = gql(`
  mutation CreateSpace($data: CreateNewSpace!) {
    createNewSpace(input: $data){
      ...Space
    }
  }
`);

export const EDIT_SPACE = gql(`
  mutation EditSpace($data: EditSpace!) {
    editASpace(input: $data) {
      ...Space
    }
  }
`);

export const DELETE_SPACE = gql(`
  mutation RemoveSpace($spaceId: String!) {
    removeASpace(spaceId: $spaceId)
  }
`);

export const JOIN_SPACE = gql(`
  mutation JoinSpace($spaceId: String!) {
    joinASpace(spaceId: $spaceId)
  }
`);

export const SPACE_EMBED_INFO = gql(`
  query GetSpaceEmbed($spaceId: String!) {
    getSpaceById(spaceId: $spaceId) {
      _id
      name
    }
  }
`);
export const GET_ALL_SPACES_FOR_ADMIN = gql(`
  query GetAllSpacesForAdmin($input: GetSpaceInput!) {
    getAllSpacesForAdmin(input: $input) {
      spaces {
        _id
        name
        slug
        spaceType
        createdAt
        participantCount
        visitationCount
        isFeatured
      }
      total
    }
  }
`);

// export const GET_SPACE_MUTE_STATUS = gql(`
//  query GetSpaceMuteStatus($input: LeaveASpaceInput!) {
//   getSpaceMuteStatus(input: $input)
// }
// `);
// export const MUTE_A_SPACE = gql(`
//  mutation MuteASpace($input: LeaveASpaceInput!) {
//   muteASpace(input: $input)
// }
// `);
// export const LEAVE_A_SPACE = gql(`
// mutation LeaveASpace($input: LeaveASpaceInput!) {
//   leaveASpace(input: $input)
// }
// `);

// export const GET_MUTE_STATUS = gql(`
// query GetMuteStatus {
//   getMuteStatus {
//     mutedRoomList
//     mutedSpaceList
//     unMutedBlogList
//     unMutedMediaList
//     muteUserList
//   }
// }
// `);

export const GET_SPACE_HUB_SETTINGS = gql(`
query GetASpaceHubSetting($input: SpaceHubSettingInput!) {
  getASpaceHubSetting(input: $input) {
    _id
    settings {
      embeddedCode
      link
      participantAccess {
        creatingMeetups
        creatingRoom
        invitingParticipants
        libraryCollection
        publishingPosts
        app
      }
      profileVisibility {
        directMeet
        directMessage
        isTurnedOn
        latestPostAndContent
        location
      }
      spaceAccess
      enablingAddingMembers
    }
  }
}
`);
export const EDIT_SPACE_HUB_SETTINGS = gql(`
mutation EditAHubSetting($input: EditAHubSettingInput!) {
  editAHubSetting(input: $input) {
    _id
    settings {
      embeddedCode
      link
      participantAccess {
        creatingMeetups
        creatingRoom
        invitingParticipants
        libraryCollection
        publishingPosts
        app
      }
      profileVisibility {
        directMeet
        directMessage
        isTurnedOn
        latestPostAndContent
        location
      }
      spaceAccess
      enablingAddingMembers
    }
  }
}
`);

export const SPACE_LIST_FRAGMENT = gql(`
  fragment SpaceList on Space {
    _id
    name
    slug
    spaceType
  }
`);

export const GET_MY_SPACE_LIST = gql(`
  query MySpaceList {
    getMySpaces {
      ...SpaceList
      roomCount
    }
  }
`);

export const GET_GLOBAL_SPACE_LIST = gql(`
  query RecommendedSpaceList($input: GetSpaceInput!) {
    getAllSpaces(input: $input) {
      spaces {
        ...SpaceList
        accessStatus
        description
        hubSettingInfo {
          settings {
            spaceAccess
          }
        }
      }
    }
  }
`);
export const GET_SHARED_SPACES = gql(`
  query GetSharedSpaces($input: GetSpaceInput!) {
  getSharedSpaces(input: $input) {
    total
    spaces {
      _id
        name
        description
        slug
        spaceType
      spaceImage {
        hash
        url
      }
    }
  }
}
`);
