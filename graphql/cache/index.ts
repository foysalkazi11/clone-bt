import { InMemoryCache, InMemoryCacheConfig } from "@apollo/client";

import USER_POLICIES from "./_users";
import { QUERY_POLICIES as MESSAGE_QUERY_POLICIES } from "./_message";
import {
  QUERY_POLICIES as THREAD_QUERY_POLICIES,
  TYPE_POLICIES as THREAD_TYPE_POLICIES,
} from "./_thread";
import { SPACE_POLICIES } from "./_space";
import { CONTENT_POLICIES } from "./_content";

const cache: InMemoryCacheConfig = {
  typePolicies: {
    ...USER_POLICIES,
    ...THREAD_TYPE_POLICIES,
    ChatParticipant: {
      keyFields: ["user", ["_id"]],
    },
    Query: {
      fields: {
        ...SPACE_POLICIES,
        ...CONTENT_POLICIES,
        ...MESSAGE_QUERY_POLICIES,
        ...THREAD_QUERY_POLICIES,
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
            // Create a Set with the __ref values from the existing mediaData
            const existingRefs = new Set(
              existing.mediaData.map((item: any) => item.__ref),
            );

            // Filter incoming mediaData to only include items not present in existingRefs
            const newItems = incoming.mediaData.filter(
              (item: any) => !existingRefs.has(item.__ref),
            );

            //Concatenate existing mediaData with the new items from incoming
            return [...newItems, ...existing.mediaData];

            // const existingMedia = existing?.mediaData || [];
            // const incomingMedia = incoming?.mediaData || [];

            // incomingMedia.forEach((iMedia: any) => {
            //   const isExisting = existingMedia.some(
            //     (eMedia: any) => eMedia.__ref === incoming.__ref,
            //   );
            //   if (!isExisting) existingMedia.push(iMedia);
            // });

            // return existingMedia;
          },
        },
      },
    },
  },
};

export default cache;
