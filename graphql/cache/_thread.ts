import { CREATE_POST, GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import {
  MessageInput,
  MessageOrderType,
  SpaceMessageInput,
} from "@type/graphql";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { ApolloCache, FieldFunctionOptions, Reference } from "@apollo/client";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import routes from "routes";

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
    ],
    merge(existing: any, incoming: any, { args }: any) {
      if (args.input.parentId) {
        return [];
      }
      const items = existing?.items || [];
      const newItems = {
        ...incoming,
        ...(args?.input?.prevToken
          ? {
              prevToken: incoming.prevToken,
              nextToken: existing.nextToken,
            }
          : {}),
        ...(args?.input?.nextToken
          ? {
              nextToken: incoming.nextToken,
              prevToken: existing.prevToken,
            }
          : {}),
        items: args?.input?.nextToken
          ? [...items, ...incoming.items]
          : [...incoming.items, ...items],
      };
      return newItems;
    },
  },
};

export const TYPE_POLICIES = {
  Message: {
    fields: {
      inheritance: {
        read(_: undefined, { variables, readField }: FieldFunctionOptions) {
          const { space = "", room = "" } = variables as any;
          const spaceInfo: Message["spaceInfo"] = readField("spaceInfo");
          const roomInfo: Message["roomInfo"] = readField("roomInfo");

          const commonParams = `${routes.library.participants}?${SearchParams.MESSAGE_POINTER}=${readField("_id")}`;
          const spaceRoute = `/blending/${spaceInfo?.slug}/${commonParams}`;
          const roomRoute = `/blending/${spaceInfo?.slug}/${routes.library.rooms}/${roomInfo?.slug}/${commonParams}`;

          // Room Level
          if (room && space) {
            return { source: "", link: "", breadcrumb: "" };
          }
          // Space Level
          if (space !== "home") {
            if (roomInfo) {
              return {
                source: roomInfo.name,
                link: roomRoute,
                breadcrumb: "",
              };
            } else {
              return { source: "", link: "", breadcrumb: "" };
            }
          }
          // Hub Level
          if (space === "home") {
            if (roomInfo) {
              return {
                source: roomInfo.name,
                link: roomRoute,
                breadcrumb: `${spaceInfo?.name}`,
              };
            } else if (spaceInfo?.slug !== "home") {
              return {
                source: spaceInfo!.name,
                link: spaceRoute,
                breadcrumb: "",
              };
            } else {
              return { source: "", link: "", breadcrumb: "" };
            }
          }
        },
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

export const addCommentToMedia = (
  cache: ApolloCache<object>,
  message: Message,
  input?: TSpaceMessageQuery,
) => {
  if (message.parentId === "") {
    cache.updateQuery(
      { query: GET_SPACE_MESSAGES, variables: input },
      (data) => {
        if (!data?.listMessagesForSpace) return;
        const isExisting = data?.listMessagesForSpace.items.some(
          (item) => item._id === message._id,
        );

        if (isExisting) return;
        return {
          listMessagesForSpace: {
            ...data?.listMessagesForSpace,
            items: [message],
          },
        };
      },
    );
  } else {
    const cacheId = cache.identify(message);
    if (!cacheId) return;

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

export const handleToUpdateCacheMessage = (
  cache: ApolloCache<object>,
  message: Message,
) => {
  const { mediaId, blogId, roomInfo, spaceInfo } = message;
  const variablesHub: TSpaceMessageQuery = {
    messageId: "",
    nextToken: "",
    order: MessageOrderType.Ascending,
    prevToken: "",
    receiver: "",
    room: "",
    space: "home",
    user: "",
  };
  addCommentToMedia(cache, message, variablesHub);

  if (spaceInfo?.slug !== "home") {
    const variablesSpace: TSpaceMessageQuery = {
      messageId: "",
      nextToken: "",
      order: MessageOrderType.Ascending,
      prevToken: "",
      receiver: "",
      room: "",
      space: spaceInfo?.slug || "",
      user: "",
    };
    addCommentToMedia(cache, message, variablesSpace);
  }

  if (mediaId || blogId) {
    const variables: TSpaceMessageQuery = {
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space: spaceInfo?.slug || "",
      mediaId: message.mediaId || "",
      blogId: message.blogId || "",
    };
    addCommentToMedia(cache, message, variables);
  }

  if (roomInfo?.slug) {
    const variables: TSpaceMessageQuery = {
      messageId: "",
      nextToken: "",
      order: MessageOrderType.Ascending,
      prevToken: "",
      receiver: "",
      room: roomInfo?.slug || "",
      space: spaceInfo?.slug || "",
      user: "",
    };
    addCommentToMedia(cache, message, variables);
  }
};
