import { InMemoryCache } from "@apollo/client";

import USER_POLICIES from "./_users";

const cache = new InMemoryCache({
  typePolicies: {
    ...USER_POLICIES,
    ChatParticipant: {
      keyFields: ["user", ["_id"]],
    },
    Query: {
      fields: {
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
          merge(existing, incoming) {
            const items = existing?.items || [];
            const newItems = { ...incoming, items: [...incoming.items, ...items] };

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
        listChatsUsers: {
          keyArgs: ["space"],
        },
      },
    },
  },
});

export default cache;
