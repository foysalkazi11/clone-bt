import { z } from "zod";

export interface IState {
  status: "Draft" | "Published" | "";
  action: {
    label: "Publish" | "Published";
    disabled: boolean;
  };
}

export const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.date().nullable(),
  body: z.object({
    type: z.literal("doc"),
    content: z.array(z.any()).min(1, "Document cannot be empty"),
  }),
});

export type TBlog = z.infer<typeof blogSchema>;
