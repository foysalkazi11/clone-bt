export const NOTIFICATION_EVENT = "notification";

const CHANNEL_PREFIX =
  process.env.NEXT_PUBLIC_PUSHER_NOTIFICATION_CHANNEL_PREFIX ?? "user";

export function getNotificationChannelName(userId: string): string {
  return `${CHANNEL_PREFIX}-${userId}`;
}

export function getPusherAuthEndpoint(): string {
  const base = process.env.NEXT_PUBLIC_PUSHER_AUTH_ENDPOINT ?? process.env.NEXT_PUBLIC_AV_MEETUP_URI;
  if (!base) return "";
  return new URL("/pusher/authentication", base).href;
}
