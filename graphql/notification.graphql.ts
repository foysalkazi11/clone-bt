import { gql } from "@type/gql";

gql(`
  fragment Notification on Notification {
    tenant
    space
    userId
    type
    meetups
    rooms
    participants
    saved
    mentions
    messages
    apps
    contents
    blogs
  }
`);

export const NOTIFICATIONS = gql(`
  query Notifications($input: NotificationInput!) {
    listNotification(input: $input) {
      ...Notification
    }
  }
`);

//NEEDSREFACTOR
export const MENTION_NOTIFICATION = gql(`
  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {
    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {
      ...Notification
    }
  }
`);

//

export const GET_ACTIVITY_STATUS = gql(`
  query Status {
    getUsersStatus(input: { limit: 100 }) {
      users
    }
  }
`);

export const SET_USER_STATUS = gql(`
  mutation SetUserStatus($status: Boolean!) {
    updateUserStatus(input: { online: $status }) {
      userId
    }
  }
`);

//NEEDSREFACTOR
export const SUBSCRIBE_USER_STATUS = gql(`
  subscription OnUserActivity($tenantId: String!) {
    onUpdateUserStatus(tenantId: $tenantId) {
      userId
      online
      isInMeet
    }
  }
`);
