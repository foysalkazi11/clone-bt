import { InMemoryCache, InMemoryCacheConfig } from "@apollo/client";

import USER_POLICIES from "./_users";
import { QUERY_POLICIES as MESSAGE_QUERY_POLICIES } from "./_message";
import { SPACE_POLICIES } from "./_space";
import { CONTENT_POLICIES } from "./_content";

const cache: InMemoryCacheConfig = {
  typePolicies: {
    ...USER_POLICIES,
    ChatParticipant: {
      keyFields: ["user", ["_id"]],
    },
    Query: {
      fields: {
        ...SPACE_POLICIES,
        ...CONTENT_POLICIES,
        ...MESSAGE_QUERY_POLICIES,
        getAllMembersOfASpace: {
          keyArgs: ["$spaceId", "$roomId", "$searchTerm", "$sortBy"],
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
            "$order",
            "$searchTerm",
            "$fileType",
            "$userId",
            "$mediaType",
          ],
          merge(existing, incoming, { args }) {
            const items = existing?.items || [];
            console.log({ existing, incoming });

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
            console.log({ existing, incoming, newItems });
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
          keyArgs: [
            "$archiveId",
            "$sortBy",
            "$mediaType",
            "$searchTerm",
            "$userId",
            "$fileType",
          ],
          merge(existing, incoming) {
            const items = existing?.mediaData || [];
            const newItems = {
              ...incoming,
              mediaData: [...incoming.mediaData, ...items],
            };
            return newItems;
          },
        },
      },
    },
  },
};

export default cache;
