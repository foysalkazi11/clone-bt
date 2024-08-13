import { CREATE_POST, GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { MessageInput } from "@type/graphql";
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
    ],
    merge(existing: any, incoming: any, { args }: any) {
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
            } else if (spaceInfo) {
              return {
                source: spaceInfo.name,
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
  console.log(message, cacheId);
  if (message.parentId === "") {
    // Updating the cache for direct posts
    cache.modify({
      fields: {
        listMessagesForSpace: (prevMessages, { readField, toReference }) => {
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
  const data = cache.readQuery({
    query: GET_SPACE_MESSAGES,
    variables: input,
  });
  if (!data?.listMessagesForSpace) return;
  if (message.parentId === "") {
    cache.writeQuery({
      query: GET_SPACE_MESSAGES,
      variables: input,
      data: {
        listMessagesForSpace: {
          ...data?.listMessagesForSpace,
          items: [message],
        },
      },
    });
  } else {
    // let findMessage = data?.listMessagesForSpace?.items?.find(
    //   (preMeg) => preMeg._id === message.parentId,
    // );
    // console.log("findMessage", findMessage);

    // findMessage.replies = [...(findMessage.replies || []), message];

    // cache.writeQuery({
    //   query: GET_SPACE_MESSAGES,
    //   variables: input,
    //   data: {
    //     listMessagesForSpace: {
    //       ...data?.listMessagesForSpace,
    //       items: [findMessage],
    //     },
    //   },
    // });
    const cacheId = cache.identify(message);
    if (!cacheId) return;
    cache.modify({
      id: cache.identify(message),
      fields: {
        replies: (prevReplies) => [...prevReplies, message],
        totalReplies: (prev) => prev + 1,
      },
    });

    // cache.writeQuery({
    //   query: GET_SPACE_MESSAGES,
    //   variables: input,
    //   data: {
    //     listMessagesForSpace: {
    //       ...data?.listMessagesForSpace,
    //       items: data?.listMessagesForSpace?.items?.map((preMeg) => {
    //         if (preMeg._id === message.parentId) {
    //           return {
    //             ...preMeg,
    //             replies: [...(preMeg.replies || []), message],
    //             totalReplies: preMeg.totalReplies || 0 + 1,
    //           };
    //         }
    //         return message;
    //       }),
    //     },
    //   },
    // });
  }

  // cache.updateQuery({ query: GET_SPACE_MESSAGES, variables: input }, (data) => {
  //   if (!data?.listMessagesForSpace) return;
  //   if (message.parentId === "") {
  //     return {
  //       listMessagesForSpace: {
  //         ...data?.listMessagesForSpace,
  //         items: [message],
  //       },
  //     };
  //   } else {
  //     const findMessage = data?.listMessagesForSpace?.items?.map(
  //       (preMeg) => preMeg._id === message.parentId,
  //     );

  //     return {
  //       listMessagesForSpace: {
  //         ...data?.listMessagesForSpace,
  //         items: data?.listMessagesForSpace?.items?.map((preMeg) => {
  //           if (preMeg._id === message.parentId) {
  //             return {
  //               ...preMeg,
  //               replies: [...(preMeg.replies || []), message],
  //               totalReplies: preMeg.totalReplies || 0 + 1,
  //             };
  //           }
  //           return message;
  //         }),
  //       },
  //     };
  //   }
  // });
  // const cacheId = cache.identify(message);
  // if (!cacheId) return;

  // cache.modify({
  //   id: `${message?.__typename}:${message?.parentId}`,
  //   fields: {
  //     comments(prevComments = [], { toReference }) {
  //       return [...prevComments, toReference(cacheId)];
  //     },
  //   },
  // });
};
