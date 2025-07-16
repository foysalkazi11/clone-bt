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

export const TASK_TYPE_POLICIES = {
  Story: {
    keyFields: (object: any) => {
      return `Story:${object._id}`;
    },
  },
};
