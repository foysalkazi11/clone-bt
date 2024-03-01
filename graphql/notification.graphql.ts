import { gql } from "@type/gql";

gql(`
  fragment Notification on Notification {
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
    files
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

export const MENTION_NOTIFICATION = gql(`
  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {
    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {
      ...Notification
    }
  }
`);
