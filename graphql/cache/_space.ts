export const SPACE_POLICIES = {
  getAllRecentSpaces: {
    // keyArgs: (args) => args?.input.page,
    // keyArgs: false,
    keyArgs: [],
    merge(existing: any = {}, incoming: any = {}) {
      let data: any = {};
      if (existing?.spaces) {
        data = { ...existing, spaces: [...existing.spaces, ...incoming.spaces] };
      } else {
        data = incoming;
      }
      return data;
    },
  },
  getAllSpaces: {
    keyArgs: [],
    merge(existing: any = {}, incoming: any = {}) {
      let data: any = {};
      if (existing?.spaces) {
        data = { ...existing, spaces: [...existing.spaces, ...incoming.spaces] };
      } else {
        data = incoming;
      }
      return data;
    },
  },
  getAllSpacesGlobal: {
    keyArgs: [],
    merge(existing: any = {}, incoming: any = {}) {
      let data: any = {};
      if (existing?.spaces) {
        data = { ...existing, spaces: [...existing.spaces, ...incoming.spaces] };
      } else {
        data = incoming;
      }
      return data;
    },
  },
};
