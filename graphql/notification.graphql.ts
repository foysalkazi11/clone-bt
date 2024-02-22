import { gql } from "@type/gql";

export const NOTIFICATIONS = gql(`
  subscription Notification($space: String!, $type: NotificationType!, $userId: String) {
    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {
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
  }
`);
