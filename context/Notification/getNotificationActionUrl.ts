import type { INotification } from "./notification.types";

export type NotificationActionUrlParams = {
  tenant?: string;
  space?: string;
  room?: string;
};

export function getNotificationActionUrl(
  notification: INotification,
  params: NotificationActionUrlParams,
  fallbackTenant: string
): string | null {
  console.log("notification", notification);
  // if (notification.link && typeof notification.link === "string") {
  //   return notification.link;
  // }
  const isRoom  = params.room !== "room";
  const meetId =
    notification.metadata && typeof notification.metadata.meetId === "string"
      ? notification.metadata.meetId
      : "";
  const chatId = notification.metadata && typeof notification.metadata.chatId === "string" ? notification.metadata.chatId : "";
  const messageId = notification.metadata && typeof notification.metadata.messageId === "string" ? notification.metadata.messageId : ""
  const tenant =
    typeof params.tenant === "string" ? params.tenant : fallbackTenant;
  const space = notification.metadata && typeof notification.metadata.spaceSlug === "string" ? notification.metadata.spaceSlug :  "home";
  const room = notification.metadata && typeof notification.metadata.roomSlug === "string" ? notification.metadata.roomSlug :  "";

  if (meetId && chatId) {
    if (room) {
      return `/${tenant}/${space}/${room}/meetups/${meetId}/stream?chatId=${chatId}`;
    }
    return `/${tenant}/${space}/meetups/${meetId}/stream?chatId=${chatId}`;
  }
  
  if (meetId) {
    if (room) {
      return `/${tenant}/${space}/${room}/meetups/${meetId}/stream`;
    }
    return `/${tenant}/${space}/meetups/${meetId}/stream`;
  }

  if (chatId) {
    return `/${tenant}/home/messages/${chatId}/conversation/stream`;
  }

  if (messageId) {
    if (room) {
      return `/${tenant}/${space}/${room}/stream?pointer=${messageId}`;
    }
    return `/${tenant}/${space}/stream?pointer=${messageId}`;
  }


  return null;

  
}

const notificatinExampleData : INotification[] = [
  {
    "type": "Application",
    "subtype": "Notification",
    "title": "Kazi testing",
    "message": "badhonkhanbk007: space message 2",
    "timestamp": "2026-03-30T05:47:00.159Z",
    "priority": "High",
    "read_status": false,
    "metadata": {
        "messageId": "69ca0e54265c0db8745aaeca",
        "roomId": "",
        "roomSlug": "",
        "spaceId": "67776720cb5481a02368daa6",
        "spaceSlug": "kazi-testing",
        "playSound": true
    },
    "createdAt": "2026-03-30T05:47:00.159Z",
    "icon": "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/blending101/users/677769a155a0601d75bcde6c/avatar",
    "link": "/blending101/home/messages/69ca0e54265c0db8745aaeca",
    "tag": "blending101-67776720cb5481a02368daa6-message-69ca0e54265c0db8745aaeca",
    "badge": "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/blending101/logo",
    "is_archived": false
},

{
    "type": "Application",
    "subtype": "Notification",
    "title": "badhonkhanbk007",
    "message": "direct message 2",
    "timestamp": "2026-03-30T05:46:29.000Z",
    "priority": "High",
    "read_status": false,
    "metadata": {
        "messageId": "69ca0e345bc8c84d5bc8ad99",
        "chatId": "677d16c6e772ab9af0ae1d88",
        "roomId": "",
        "spaceId": "",
        "meetId": "",
        "playSound": true
    },
    "createdAt": "2026-03-30T05:46:29.000Z",
    "icon": "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/blending101/users/677769a155a0601d75bcde6c/avatar",
    "link": "/blending101/home/messages/69ca0e345bc8c84d5bc8ad99",
    "tag": "blending101-dm-69ca0e345bc8c84d5bc8ad99-677764da41b2f14d2d68dbdd",
    "badge": "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/blending101/logo",
    "is_archived": false
}
]
