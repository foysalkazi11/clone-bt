import { BlogsQuery } from "@type/graphql";

export type TBlogView = "pageView" | "modalView";

export type TSingleBlog = BlogsQuery["getAllSpaceBlogs"]["blogs"][number] & {
  view?: TBlogView;
};
