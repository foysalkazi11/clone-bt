import { SpaceAccessEnum } from "@type/graphql";
import { z } from "zod";

export const todoSchema = z.object({
  name: z.string().min(1),
  story: z.string().nullable(),
  criteria: z.string().nullable(),
  author: z.string().nonempty(),
  owner: z.string().nonempty(),
  access: z.nativeEnum(SpaceAccessEnum),
  parentId: z.string().nullable(),
  effortEstimate: z.string(),
});

export type TTodo = z.infer<typeof todoSchema>;

export const defaultTodo: TTodo = {
  name: "",
  story: "",
  criteria: "",
  author: "",
  owner: "",
  access: SpaceAccessEnum.Public,
  parentId: "",
  effortEstimate: "",
};
