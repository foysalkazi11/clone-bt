import { BlogFormQuery, SpaceAccessEnum } from "@type/graphql";
import { parseISO } from "date-fns";
import getUserName from "utils/string/userName";

export enum ActionKind {
  HYDRATE_BLOG = "HYDRATE_BLOG",
  UPDATE_BLOG = "UPDATE_BLOG",
}
export type Action =
  | {
      type: ActionKind.HYDRATE_BLOG;
      payload: BlogFormQuery;
    }
  | {
      type: ActionKind.UPDATE_BLOG;
      payload: {
        key: keyof State;
        value: State[keyof State];
      };
    };

export interface State {
  author: {
    id: string;
    name: string;
  };
  date: Date | null;
  description: string;
  thumbnail: string;
  tags: string[];
  access: SpaceAccessEnum;
}
function reducer(state: State, action: Action): State {
  const { type, payload } = action;
  switch (type) {
    case ActionKind.HYDRATE_BLOG:
      const blog = payload.getASpaceBlogById;
      console.log("Blog", blog);
      if (!blog) return state;
      return {
        ...state,
        description: blog.description || "",
        author: {
          id: blog.author?._id!,
          name: getUserName(blog.author),
        },
        access: blog.blogAccess || SpaceAccessEnum.Public,
        date: blog.publishDate ? parseISO(blog.publishDate) : null,
        tags: blog.keywords || [],
        thumbnail: blog.customThumbnail || blog.coverImage || "",
      };

    case ActionKind.UPDATE_BLOG:
      return {
        ...state,
        [payload.key]: payload.value,
      };

    default:
      return state;
  }
}

export default reducer;

export const DEFAULT_STATE: State = {
  access: SpaceAccessEnum.Public,
  author: {
    id: "",
    name: "",
  },
  date: new Date(),
  description: "",
  thumbnail: "",
  tags: [],
};
