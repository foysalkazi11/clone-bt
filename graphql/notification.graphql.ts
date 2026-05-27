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

gql(`
  fragment NotificationBellItemFields on NotificationBellItem {
    _id
    type
    subtype
    title
    message
    timestamp
    createdAt
    priority
    read_status
    metadata
    icon
    link
    tag
    badge
    is_archived
    isJoinable
    createdBy {
      userId
      displayName
      image
    }
    userList {
      userId
      read_status
      readAt
    }
  }
`);

export const LIST_NOTIFICATION_BELL = gql(`
  query ListNotificationBell($input: NotificationBellListInput) {
    listNotificationBell(input: $input) {
      nextToken
      unreadCount
      items {
        ...NotificationBellItemFields
      }
    }
  }
`);

export const MARK_NOTIFICATION_BELL_AS_READ = gql(`
  mutation MarkNotificationBellAsRead($input: MarkNotificationBellAsReadInput!) {
    markNotificationBellAsRead(input: $input) {
      success
      modifiedCount
    }
  }
`);

export const MARK_SINGLE_NOTIFICATION_AS_READ = gql(`
  mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {
    markSingleNotificationAsRead(input: $input) {
      success
      modifiedCount
    }
  }
`);

export const MARK_ALL_NOTIFICATIONS_AS_READ = gql(`
  mutation MarkAllNotificationsAsRead {
    markAllNotificationsAsRead {
      success
      modifiedCount
    }
  }
`);

export const ON_MEET_JOINABLE_STATUS_CHANGED = gql(`
  subscription OnMeetJoinableStatusChanged($tenantId: String!) {
    onMeetJoinableStatusChanged(tenantId: $tenantId) {
      tenantId
      meetId
      isJoinable
    }
  }
`);
