import { MeetupTypeEnum } from "@type/graphql";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { ApolloCache, FieldFunctionOptions, gql, Reference } from "@apollo/client";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import routes from "routes";

const EMOJI_UPDATE_FRAGMENT = gql`
  fragment EmojiUpdate on Message {
    emojis {
      name
      emoji
      emojiCode
      emojiCount
      image
      skinTone
      userList {
        userId {
          _id
          displayName
          firstName
          lastName
        }
      }
    }
  }
`;

/** Get a stable id for deduping: Apollo ref (e.g. "Message:id") or _id. */
function getItemId(item: any): string | null {
  if (!item) return null;
  const ref = item?.__ref;
  if (typeof ref === "string") {
    const parts = ref.split(":");
    return parts.length > 1 ? parts[1] : ref;
  }
  return item._id ?? null;
}

/** Merge two item arrays and keep first occurrence per id (no duplicate keys). */
export function dedupeItemsById(items: any[]): any[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const id = getItemId(item);
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export const QUERY_POLICIES = {
  listMessagesForSpace: {
    keyArgs: [
      "$space",
      "$user",
      "$room",
      "$messageId",
      "$receiver",
      "$messageId",
      "$order",
      "$searchTerm",
      "$fileType",
      "$userId",
      "$mediaType",
      "$mediaId",
      "$parentId",
      "$blogId",
      "$meetId",
      "$meetFilter",
      "$hubMessageFilterType",
    ],
    merge(existing: any, incoming: any, { args }: any) {
      if (args?.input?.parentId) {
        return [];
      }
      const existingItems = existing?.items || [];
      const incomingItems = incoming?.items || [];
      const hasNext = !!args?.input?.nextToken;
      const hasPrev = !!args?.input?.prevToken;
      const mergedItems = hasNext
        ? dedupeItemsById([...existingItems, ...incomingItems])
        : hasPrev
          ? dedupeItemsById([...incomingItems, ...existingItems])
          : dedupeItemsById(incomingItems);
      const newItems = {
        ...incoming,
        ...(hasPrev
          ? {
              prevToken: incoming.prevToken,
              nextToken: existing?.nextToken,
            }
          : {}),
        ...(hasNext
          ? {
              nextToken: incoming.nextToken,
              prevToken: existing?.prevToken,
            }
          : {}),
        items: mergedItems,
      };
      return newItems;
    },
  },
  listMessagesForSpaceGlobal: {
    keyArgs: [
      "$space",
      "$user",
      "$room",
      "$messageId",
      "$receiver",
      "$messageId",
      "$order",
      "$searchTerm",
      "$fileType",
      "$userId",
      "$mediaType",
      "$mediaId",
      "$parentId",
      "$blogId",
      "$meetId",
      "$meetFilter",
      "$hubMessageFilterType",
    ],
    merge(existing: any, incoming: any, { args }: any) {
      if (args?.input?.parentId) {
        return [];
      }
      const existingItems = existing?.items || [];
      const incomingItems = incoming?.items || [];
      const hasNext = !!args?.input?.nextToken;
      const hasPrev = !!args?.input?.prevToken;
      const mergedItems = hasNext
        ? dedupeItemsById([...existingItems, ...incomingItems])
        : hasPrev
          ? dedupeItemsById([...incomingItems, ...existingItems])
          : dedupeItemsById(incomingItems);
      const newItems = {
        ...incoming,
        ...(hasPrev
          ? {
              prevToken: incoming.prevToken,
              nextToken: existing?.nextToken,
            }
          : {}),
        ...(hasNext
          ? {
              nextToken: incoming.nextToken,
              prevToken: existing?.prevToken,
            }
          : {}),
        items: mergedItems,
      };
      return newItems;
    },
  },
};

function getMeetupSource(meetupType: MeetupTypeEnum | undefined): string {
  if (meetupType === MeetupTypeEnum.Meeting) {
    return "Meeting";
  } else if (meetupType === MeetupTypeEnum.DirectCall) {
    return "Direct Call";
  } else if (meetupType === MeetupTypeEnum.Meet) {
    return "Direct Meet";
  } else if (meetupType === MeetupTypeEnum.MeetNow) {
    return "Meet Now";
  } else if (meetupType === MeetupTypeEnum.Permalink) {
    return "Permanent Link";
  }
  return "Direct Meet";
}

function getLink(
  extension: string,
  { tenant, space, room }: { tenant?: string; space?: string; room?: string },
) {
  return `/${tenant}/${space}${room ? `/${routes.library.rooms}/${room}` : ""}/${extension}`;
}
export const TYPE_POLICIES = {
  Message: {
    fields: {
      inheritance: {
        read(_: undefined, { variables, readField }: FieldFunctionOptions) {
          const { space = "", room = "" } = variables as any;
          const tenant = readField<Message["tenantId"]>("tenantId") ?? "";
          const spaceInfo = readField<Message["spaceInfo"]>("spaceInfo");
          const roomInfo = readField<Message["roomInfo"]>("roomInfo");
          const mediaInfo = readField<Reference>("mediaInfo");
          const chatInfo = readField<Reference>("chatInfo");
          const blogInfo = readField<Reference>("blogInfo");
          const meetInfo = readField<Message["meetInfo"]>("meetInfo");

          // Media Handle
          if (mediaInfo) {
            const mediaId = readField("_id", mediaInfo);
            const mediaName = readField("name", mediaInfo);

            const archiveInfo = readField<Reference>("archiveInfo");
            const archiveId = readField("_id", archiveInfo);
            const archiveName = readField("archiveName", archiveInfo);

            return {
              source: mediaName,
              link: getLink(
                `archive/${archiveId}/comments/mediaId_${mediaId}`,
                { tenant, space: spaceInfo?.slug, room: roomInfo?.slug },
              ),
              breadcrumb: `${archiveName} > ${roomInfo ? `${roomInfo.name} > ` : ""}${spaceInfo?.name}`,
            };
          } else if (blogInfo) {
            const blogId = readField("_id", blogInfo);
            const blogName = readField("title", blogInfo);

            return {
              source: blogName,
              link: getLink(`blogs/comments/${blogId}`, {
                tenant,
                space: spaceInfo?.slug,
                room: roomInfo?.slug,
              }),
              breadcrumb: `${roomInfo ? `${roomInfo.name} > ` : ""}${spaceInfo?.name}`,
            };
          } else {
            const route = getLink(
              `${routes.library.participants}?${SearchParams.MESSAGE_POINTER}=${readField("_id")}`,
              { tenant, space: spaceInfo?.slug, room: roomInfo?.slug },
            );

            // Room Level
            if (room && space) {
              return { source: "", link: "", breadcrumb: "" };
            }

            // Space Level
            if (space !== "home") {
              if (roomInfo) {
                return {
                  source: roomInfo.name,
                  link: route,
                  breadcrumb: "",
                };
              } else {
                return { source: "", link: "", breadcrumb: "" };
              }
            }

            // Hub Level
            if (space === "home") {
              if (meetInfo) {
                const meetupType: MeetupTypeEnum | undefined = readField(
                  "meetupType",
                  meetInfo,
                );

                let source = getMeetupSource(meetupType);
                return {
                  source,
                  link: getLink(
                    `${routes.library.messages}/${readField("_id", chatInfo)}/${routes.library.participants}?${SearchParams.MESSAGE_POINTER}=${readField("_id")}`,
                    { tenant, space: "home" },
                  ),
                  breadcrumb: "",
                };
              }
              if (chatInfo) {
                return {
                  source: "Direct Message",
                  link: getLink(
                    `${routes.library.messages}/${readField("_id", chatInfo)}/${routes.library.participants}?${SearchParams.MESSAGE_POINTER}=${readField("_id")}`,
                    { tenant, space: "home" },
                  ),
                  breadcrumb: "",
                };
              }
              if (roomInfo) {
                return {
                  source: roomInfo.name,
                  link: route,
                  breadcrumb: `${spaceInfo?.name}`,
                };
              } else if (spaceInfo?.slug !== "home") {
                return {
                  source: spaceInfo?.name ?? "",
                  link: route,
                  breadcrumb: "",
                };
              } else {
                return { source: "", link: "", breadcrumb: "" };
              }
            }
          }
        },
      },
      // Subscription update payloads (updateMessageSubscription) only populate
      // `emojis` — all resolved reference fields come back null. These merge
      // functions preserve the existing cached value whenever incoming is null
      // so avatar, name, spaceInfo, etc. are never wiped out by a reaction event.
      senderInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      receiverInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      spaceInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      roomInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      meetInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      replySiblingParentId: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      blogInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      archiveInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      mediaInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
      chatInfo: {
        merge: (existing: unknown, incoming: unknown) =>
          incoming !== null && incoming !== undefined ? incoming : (existing ?? null),
      },
    },
  },
};

export function addMessageToThread(
  cache: ApolloCache<object>,
  message: Message,
) {
  const cacheId = cache.identify(message);
  if (!cacheId) return;

  if (message.parentId === "") {
    // Updating the cache for direct posts
    cache.modify({
      fields: {
        listMessagesForSpace: (
          prevMessages,
          { readField, toReference, storeFieldName },
        ) => {
          //storeFieldName can be use to modify data in the cache
          // Checking if there is any message with this id already exists
          const isExisting = prevMessages?.items.some(
            (ref: Reference) => readField("_id", ref) === message._id,
          );
          if (isExisting) {
            return prevMessages;
          } else {
            return {
              ...prevMessages,
              items: [toReference(cacheId), ...prevMessages.items],
            };
          }
        },
      },
    });
  } else {
    // Updating the cache for replies
    cache.modify({
      id: `${message?.__typename}:${message?.parentId}`,
      fields: {
        totalReplies: (prev) => prev + 1,
        replies(prevReplies = [], { toReference }) {
          return [...prevReplies, toReference(cacheId)];
        },
      },
    });
  }
}

export function editMessageToThread(
  cache: ApolloCache<object>,
  message: Message,
) {}

// Guards against the stale createHomeMessage fan-out (Lambda container reuse)
// delivering emojis:[] after the correct updateMessageSubscription has already
// written live reactions into the cache. Only preserves existing when incoming
// is empty AND the cache already holds at least one emoji.
function resolveEmojis(
  cache: ApolloCache<object>,
  cacheId: string,
  incoming: Message["emojis"],
): Message["emojis"] {
  if (incoming && incoming.length > 0) return incoming;
  const existing = cache.readFragment<{ emojis: Message["emojis"] }>({
    id: cacheId,
    fragment: EMOJI_UPDATE_FRAGMENT,
  });
  return existing?.emojis?.length ? existing.emojis : incoming;
}

export const addCommentToMedia = (
  cache: ApolloCache<object>,
  message: Message,
  _input?: TSpaceMessageQuery,
) => {
  const cacheId = cache.identify(message);
  if (!cacheId) return;

  // Write updated emoji data to the normalized cache entry before touching the list.
  // For existing messages (reaction updates via updateMessageSubscription) this is the
  // only write needed — the list structure stays unchanged. For new messages Apollo
  // merges the initial emojis as part of the full object write below.
  if (message.emojis !== undefined) {
    cache.writeFragment({
      id: cacheId,
      fragment: EMOJI_UPDATE_FRAGMENT,
      data: { emojis: resolveEmojis(cache, cacheId, message.emojis) },
    });
  }

  if (message.parentId === "") {
    cache.modify({
      fields: {
        listMessagesForSpace: (prevMessages, { readField, toReference }) => {
          const prev = prevMessages as { items?: unknown[] } | undefined;
          const items = prev?.items ?? [];
          const isExisting = items.some(
            (ref) =>
              readField("_id", ref as Reference) === message._id,
          );
          if (isExisting) return prevMessages;
          return {
            ...prev,
            items: [toReference(cacheId), ...items],
          };
        },
      },
    });
  } else {
    cache.modify({
      id: `${message?.__typename}:${message?.parentId}`,
      fields: {
        replies(prevReplies = [], { toReference, readField }) {
          const isExisting = prevReplies?.some(
            (ref: Reference) => readField("_id", ref) === message._id,
          );
          if (isExisting) return prevReplies;
          return [...prevReplies, toReference(cacheId)];
        },
      },
    });
  }
};

export const addCommentToMeetStream = (
  cache: ApolloCache<object>,
  message: Message,
  _input?: TSpaceMessageQuery,
) => {
  const cacheId = cache.identify(message);
  if (!cacheId) return;

  if (message.emojis !== undefined) {
    cache.writeFragment({
      id: cacheId,
      fragment: EMOJI_UPDATE_FRAGMENT,
      data: { emojis: resolveEmojis(cache, cacheId, message.emojis) },
    });
  }

  cache.modify({
    fields: {
      listMessagesForSpace: (prevMessages, { readField, toReference }) => {
        const prev = prevMessages as { items?: unknown[] } | undefined;
        const items = prev?.items ?? [];
        const isExisting = items.some(
          (ref) =>
            readField("_id", ref as Reference) === message._id,
        );
        if (isExisting) return prevMessages;
        return {
          ...prev,
          items: [toReference(cacheId), ...items],
        };
      },
    },
  });
};

// export const handleToUpdateCacheMessage = (
//   cache: ApolloCache<object>,
//   message: Message,
// ) => {
//   const { mediaId, blogId, roomInfo, spaceInfo, meetInfo, parentId } = message;
//   const variablesHub: TSpaceMessageQuery = {
//     messageId: "",
//     nextToken: "",
//     order: MessageOrderType.Ascending,
//     prevToken: "",
//     receiver: "",
//     room: "",
//     space: "home",
//     user: "",
//   };
//   addCommentToMedia(cache, message, variablesHub);

//   if (spaceInfo?.slug !== "home") {
//     const variablesSpace: TSpaceMessageQuery = {
//       messageId: "",
//       nextToken: "",
//       order: MessageOrderType.Ascending,
//       prevToken: "",
//       receiver: "",
//       room: "",
//       space: spaceInfo?.slug || "",
//       user: "",
//     };
//     addCommentToMedia(cache, message, variablesSpace);
//   }

//   if (mediaId || blogId) {
//     const variables: TSpaceMessageQuery = {
//       order: MessageOrderType.Ascending,
//       nextToken: "",
//       prevToken: "",
//       space: spaceInfo?.slug || "",
//       mediaId: message.mediaId || "",
//       blogId: message.blogId || "",
//     };
//     addCommentToMedia(cache, message, variables);
//   }

//   if (roomInfo?.slug) {
//     const variables: TSpaceMessageQuery = {
//       messageId: "",
//       nextToken: "",
//       order: MessageOrderType.Ascending,
//       prevToken: "",
//       receiver: "",
//       room: roomInfo?.slug || "",
//       space: spaceInfo?.slug || "",
//       user: "",
//     };
//     addCommentToMedia(cache, message, variables);
//   }

//   if (meetInfo?.meetId && parentId) {
//     const variables: TSpaceMessageQuery = {
//       order: MessageOrderType.Ascending,
//       nextToken: "",
//       prevToken: "",
//       space: spaceInfo?.slug || "",
//       meetId: meetInfo?.meetId || "",
//       room: roomInfo?.slug || "",
//     };
//     addCommentToMeetStream(cache, message, variables);
//   }
// };
