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
  if (notification.link && typeof notification.link === "string") {
    return notification.link;
  }
  const meetId =
    notification.metadata && typeof notification.metadata.meetId === "string"
      ? notification.metadata.meetId
      : null;
  if (!meetId) return null;

  const tenant =
    typeof params.tenant === "string" ? params.tenant : fallbackTenant;
  const space = typeof params.space === "string" ? params.space : "home";
  const room = typeof params.room === "string" ? params.room : undefined;

  if (room) {
    return `/${tenant}/${space}/${room}/meetups/${meetId}/stream`;
  }
  return `/${tenant}/${space}/meetups/${meetId}/stream`;
}
