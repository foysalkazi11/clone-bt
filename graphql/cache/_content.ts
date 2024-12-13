export const CONTENT_POLICIES = {
  listUserFileBundle: {
    keyArgs: [
      "$space",
      "$room",
      "$sortBy",
      "$mediaType",
      "$searchTerm",
      "$userId",
      "$fileType",
    ],
    merge(existing: any, incoming: any) {
      return {
        ...incoming,
        mediaData: [
          ...(existing?.mediaData ?? []),
          ...(incoming.mediaData ?? []),
        ],
      };
    },
  },
};
