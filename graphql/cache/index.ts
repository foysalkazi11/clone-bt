import { InMemoryCache } from "@apollo/client";

import USER_POLICIES from "./_users";
import { SpaceMessageInput } from "@type/graphql";

const cache = new InMemoryCache({
  typePolicies: {
    ...USER_POLICIES,
    Query: {
      fields: {
        // getAllMembersOfASpace: {
        //   keyArgs: (args) => args?.input.spaceId,
        //   merge(existing, incoming) {
        //     const users = [...(existing?.users || [])];
        //     incoming?.users.forEach((incoming: any) => {
        //       const isExisting = users.some((user) => user.userId.__ref === incoming.userId.__ref);
        //       if (!isExisting) users.push(incoming);
        //     });
        //     return { ...incoming, users };
        //   },
        // },
        listMessagesForSpace: {
          keyArgs: (args) => args?.input.space,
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
      },
    },
  },
});

export default cache;
