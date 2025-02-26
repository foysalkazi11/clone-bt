import { gql } from "@type/gql";

export const GET_SPACE_MUTE_STATUS = gql(`
 query GetSpaceMuteStatus($input: LeaveASpaceInput!) {
  getSpaceMuteStatus(input: $input)
}
`);
export const MUTE_A_SPACE = gql(`
 mutation MuteASpace($input: LeaveASpaceInput!) {
  muteASpace(input: $input)
}
`);
export const LEAVE_A_SPACE = gql(`
mutation LeaveASpace($input: LeaveASpaceInput!) {
  leaveASpace(input: $input)
}
`);

export const GET_MUTE_STATUS = gql(`
query GetMuteStatus {
  getMuteStatus {
    mutedRoomList
    mutedSpaceList
    unMutedBlogList
    unMutedMediaList
    muteUserList
     mutedRoomsWithSpace {
      room
      space
    }
  }
}
`);

export const GET_MEDIA_MUTE_STATUS = gql(`
 query GetMediaMuteStatus($mediaId: String!) {
  getMediaMuteStatus(mediaId: $mediaId)
}
`);
export const TOGGLE_MUTE_STATUS_FOR_MEDIA = gql(`
 mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {
  toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)
}
`);
// export const LEAVE_A_SPACE = gql(`
// mutation LeaveASpace($input: LeaveASpaceInput!) {
//   leaveASpace(input: $input)
// }
// `);

export const GET_BLOG_MUTE_STATUS = gql(`
 query GetBlogMuteStatus($blogId: String!){
  getBlogMuteStatus(blogId: $blogId)
}
`);
export const TOGGLE_MUTE_STATUS_FOR_BLOG = gql(`
 mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {
  toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)
}
`);

export const GET_USER_MUTE_STATUS = gql(`
query GetUserMuteStatus($userId: String!) {
  getUserMuteStatus(userId: $userId)
}
`);
export const GET_USER_MUTE_AND_FAVORITE_STATUS = gql(`
query GetUserMuteAndFavoriteStatus($userId: String!) {
  getUserMuteAndFavoriteStatus(userId: $userId) {
    isFavorite
    isMuted
  }
}
`);

export const MUTE_A_USER = gql(`
mutation MuteAUser($userId: String!) {
  muteAUser(userId: $userId)
}
`);
export const Favorite_A_USER = gql(`
mutation AddAUserToFavorite($userId: String!) {
  addAUserToFavorite(userId: $userId)
}
`);
