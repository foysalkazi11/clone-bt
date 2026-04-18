import { InMemoryCache, InMemoryCacheConfig } from "@apollo/client";

import USER_POLICIES from "./_users";
import { QUERY_POLICIES as MESSAGE_QUERY_POLICIES } from "./_message";
import {
  QUERY_POLICIES as THREAD_QUERY_POLICIES,
  TYPE_POLICIES as THREAD_TYPE_POLICIES,
} from "./_thread";
import { SPACE_POLICIES } from "./_space";
import { CONTENT_POLICIES } from "./_content";
import { HubShelfContentQuery } from "@type/graphql";
import { TASK_POLICIES, TASK_TYPE_POLICIES } from "./_task";
type HubShelfContent =
  HubShelfContentQuery["getAllMediaDataByArchiveIdsForHub"];
const cache: InMemoryCacheConfig = {
  typePolicies: {
    ...USER_POLICIES,
    ...THREAD_TYPE_POLICIES,
    ...TASK_TYPE_POLICIES,
    Product: {
      keyFields: ["_id"],
    },
    ShopCampaign: {
      keyFields: ["_id"],
    },
    ChatParticipant: {
      keyFields: ["user", ["_id"]],
    },
    Query: {
      fields: {
        ...SPACE_POLICIES,
        ...CONTENT_POLICIES,
        ...MESSAGE_QUERY_POLICIES,
        ...THREAD_QUERY_POLICIES,
        ...TASK_POLICIES,
        getAllMembersOfASpace: {
          keyArgs: [
            "$spaceId",
            "$roomId",
            "$searchTerm",
            "$sortBy",
            "$chatId",
            "$meetId",
            "$status",
          ],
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
        getAllMediaDataByArchiveIdsForHub: {
          keyArgs: [
            "$sortBy",
            "$mediaType",
            "$searchTerm",
            "$fileType",
            "$userId",
            "$tags",
            "$archiveIds",
            "$roomSlug",
            "$spaceId",
            "$date",
          ],
          merge(existing: HubShelfContent, incoming: HubShelfContent) {
            return {
              ...incoming,
              mediaData: [
                ...(existing?.mediaData || []),
                ...(incoming?.mediaData || []),
              ],
            };
          },
        },
        // getAllMediaWithPointer: {
        //   keyArgs: false,
        //   merge(existing, incoming) {
        //     console.log({ existing, incoming });

        //     return existing;
        //   },
        // },
        getAllMediaDataByArchiveId: {
          keyArgs: [
            "$archiveId",
            "$sortBy",
            "$mediaType",
            "$searchTerm",
            "$userId",
            "$fileType",
            "$tags",
          ],
          merge(existing, incoming) {
            const existingMediaData = existing?.mediaData || [];
            const incomingMediaData = incoming?.mediaData || [];
            // console.log({ existingMediaData, incomingMediaData });

            // Create a Set of existing media references for quick lookup
            const existingRefs = new Set(
              existingMediaData.map((item: any) => item.__ref),
            );

            // Filter incoming mediaData to exclude duplicates
            const uniqueIncomingMediaData = incomingMediaData.filter(
              (item: any) => !existingRefs.has(item.__ref),
            );

            return {
              ...incoming,
              mediaData: [...existingMediaData, ...uniqueIncomingMediaData],
            };
          },
        },
        // getAllMediaDataByArchiveId: {
        //   keyArgs: [
        //     "$archiveId",
        //     "$sortBy",
        //     "$mediaType",
        //     "$searchTerm",
        //     "$userId",
        //     "$fileType",
        //     "$tags",
        //   ],
        //   merge(existing, incoming) {
        //     const existingMedia = [...(existing?.mediaData || [])];
        //     const newMedia: any[] = [];
        //     console.log({ existing, incoming });

        // const existingMedia = [
        //   ...(existing?.mediaData || []),
        //   ...(incoming?.mediaData || []),
        // ];
        // console.log({ existing, incoming });

        // incoming?.mediaData.forEach((iMedia: any) => {
        //   const isExisting = existingMedia.some(
        //     (eMedia: any) => eMedia.__ref === iMedia.__ref,
        //   );

        //   //! need to change logic add to to the end of data array
        //   if (!isExisting) newMedia.push(iMedia);
        // });
        // // console.log({ newMedia });

        //     return { ...incoming, mediaData: existingMedia };
        //   },
        // },
      },
    },
  },
};

export default cache;
