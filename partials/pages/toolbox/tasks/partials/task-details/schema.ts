import { TaskLevelEnum, IssueEnum, SpaceAccessEnum } from "@type/graphql";
import { z } from "zod";

export const taskSchema = z.object({
  name: z.string().nonempty(),
  description: z.string().nullable(),
  labels: z.array(z.string()),
  assignee: z.string().nonempty(),
  reporter: z.string().nonempty(),
  priority: z.nativeEnum(TaskLevelEnum).nullable(),
  sprintId: z.string().nonempty(),
  storyId: z.string().optional(),
  epic: z.string(),
  effort: z.string(),
  access: z.nativeEnum(SpaceAccessEnum),
  projectStateId: z.string().nonempty(),
});

export type TTask = z.infer<typeof taskSchema>;

export const defaultTask: TTask = {
  projectStateId: "",
  name: "",
  description: "",
  labels: [],
  assignee: "",
  reporter: "",
  priority: null,
  sprintId: "",
  storyId: undefined,
  epic: "",
  effort: "",
  access: SpaceAccessEnum.Public,
};
