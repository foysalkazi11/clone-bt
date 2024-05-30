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
          keyArgs: (args) => args?.input.spaceId,
          merge(existing, incoming) {
            const users = [...(existing?.users || [])];
            incoming?.users.forEach((incoming: any) => {
              const isExisting = users.some((user) => user.userId.__ref === incoming.userId.__ref);
              if (!isExisting) users.push(incoming);
            });
            return { ...incoming, users };
          },
        },
        listMessagesForSpace: {
          keyArgs: ["$space", "$user"],
          merge(existing, incoming, { args }) {
            console.log(existing, incoming, args);
            const items = existing?.items || [];
            const newItems = {
              ...incoming,
              items: args?.input?.prevToken ? [...items, ...incoming.items] : [...incoming.items, ...items],
            };
            return newItems;
          },
        },
        listMessagesForRoom: {
          keyArgs: ["spaceId", "roomId"],
          merge(existing, incoming) {
            const items = existing?.items || [];
            const newItems = { ...incoming, items: [...incoming.items, ...items] };
            return newItems;
          },
        },
      },
    },
  },
};

export default cache;
