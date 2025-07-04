export const TASK_POLICIES = {
  getAllStories: {
    keyArgs: ["$space", "$room", "$storyType", "$limit"],
    merge(existing: any = {}, incoming: any = {}) {
      let data: any = {};
      if (existing?.stories) {
        data = {
          ...existing,
          stories: [...existing.stories, ...incoming.stories],
        };
      } else {
        data = incoming;
      }
      return data;
    },
  },
};
