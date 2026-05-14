import type { ListNotificationBellQuery } from "@type/graphql";
import type { INotification } from "./notification.types";

type BellItem = ListNotificationBellQuery["listNotificationBell"]["items"][number];

export function normalizeBellMetadata(
  metadata: BellItem["metadata"],
): Record<string, unknown> | undefined {
  if (metadata == null) return undefined;
  if (typeof metadata === "string") {
    try {
      const parsed = JSON.parse(metadata) as unknown;
      return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : undefined;
    } catch {
      return undefined;
    }
  }
  if (typeof metadata === "object" && !Array.isArray(metadata)) {
    return metadata as Record<string, unknown>;
  }
  return undefined;
}

export function mapBellItemToNotification(item: BellItem): INotification {
  const ts = toIsoString(item.timestamp);
  const created = item.createdAt != null ? toIsoString(item.createdAt) : undefined;
  return {
    _id: item._id,
    type: item.type,
    subtype: item.subtype ?? undefined,
    title: item.title,
    message: item.message,
    timestamp: ts || created || "",
    priority: item.priority ?? undefined,
    read_status: item.read_status,
    metadata: normalizeBellMetadata(item.metadata),
    createdAt: created,
    icon: item.icon ?? undefined,
    link: item.link ?? undefined,
    tag: item.tag ?? undefined,
    badge: item.badge ?? undefined,
    is_archived: item.is_archived ?? undefined,
    createdBy: item.createdBy
      ? {
          userId: item.createdBy.userId ?? undefined,
          displayName: item.createdBy.displayName ?? undefined,
          image: item.createdBy.image ?? undefined,
        }
      : undefined,
    userList: item.userList?.map((u) => ({
      userId: u.userId,
      read_status: u.read_status,
      readAt: u.readAt != null ? toIsoString(u.readAt) : undefined,
    })),
    isJoinable: item.isJoinable ?? undefined,
  };
}

function toIsoString(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

export function mapBellItemsToNotifications(
  items: BellItem[],
): INotification[] {
  return items.map(mapBellItemToNotification);
}

export function normalizeBellNextToken(
  token: string | null | undefined,
): string | null {
  if (token == null || token === "") return null;
  return token;
}

export function bellHasMoreNextPage(nextToken: string | null): boolean {
  return nextToken != null && nextToken !== "";
}

function semanticDedupKey(n: INotification): string | null {
  if (n.tag && n.timestamp && n.title) {
    return `${n.tag}-${n.timestamp}-${n.title}`;
  }
  return null;
}

export function mergeBellIntoList(
  prev: INotification[],
  incoming: INotification,
): INotification[] {
  if (incoming._id) {
    const idx = prev.findIndex((n) => n._id === incoming._id);
    if (idx >= 0) {
      const copy = [...prev];
      const merged = { ...copy[idx], ...incoming };
      copy.splice(idx, 1);
      return [merged, ...copy];
    }
    return [incoming, ...prev];
  }

  const incomingKey = semanticDedupKey(incoming);
  if (incomingKey) {
    const idx = prev.findIndex((n) => semanticDedupKey(n) === incomingKey);
    if (idx >= 0) {
      const copy = [...prev];
      const merged = { ...copy[idx], ...incoming };
      copy.splice(idx, 1);
      return [merged, ...copy];
    }
  }

  return [incoming, ...prev];
}
