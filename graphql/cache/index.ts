import { InMemoryCache, InMemoryCacheConfig } from "@apollo/client";

import USER_POLICIES from "./_users";
import { QUERY_POLICIES as MESSAGE_QUERY_POLICIES } from "./_message";
import { SPACE_POLICIES } from "./_space";

const cache: InMemoryCacheConfig = {
  typePolicies: {
    ...USER_POLICIES,
    ChatParticipant: {
      keyFields: ["user", ["_id"]],
    },
    Query: {
      fields: {
        ...MESSAGE_QUERY_POLICIES,
        ...SPACE_POLICIES,
        getAllMembersOfASpace: {
          keyArgs: ["$spaceId", "$roomId", "$searchTerm"],
          merge(existing, incoming) {
            const users = [...(existing?.users || [])];
            incoming?.users.forEach((incoming: any) => {
              const isExisting = users.some(
                (user) => user.userId.__ref === incoming.userId.__ref,
              );
              if (!isExisting) users.push(incoming);
            });
            return { ...incoming, users };
          },
        },
        listMessagesForSpace: {
          keyArgs: [
            "$space",
            "$user",
            "$room",
            "$messageId",
            "$receiver",
            "$messageId",
          ],
          merge(existing, incoming, { args }) {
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
        listMessagesForRoom: {
          keyArgs: ["spaceId", "roomId"],
          merge(existing, incoming) {
            const items = existing?.items || [];
            const newItems = {
              ...incoming,
              items: [...incoming.items, ...items],
            };
            return newItems;
          },
        },
        getAllMediaDataByArchiveId: {
          merge(existing, incoming) {
            const items = existing?.mediaData || [];
            const newItems = {
              ...incoming,
              mediaData: [...incoming.mediaData, ...items],
            };
            return newItems;
          },
        },
        listUserFileBundle: {
          // keyArgs: (args, context) => {
          //   console.log(args, context);
          //   return [args!.input.filter.searchTerm];
          // },
          keyArgs: ["$input"],
          merge(existing, incoming) {
            return incoming;
          },
        },
      },
    },
  },
};

export default cache;
