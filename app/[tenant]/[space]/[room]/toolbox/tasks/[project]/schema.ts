import { TaskLevelEnum, IssueEnum, SpaceAccessEnum } from "@type/graphql";
import { z } from "zod";

export const ticketSchema = z.object({
  name: z.string().nonempty(),
  description: z.string(),
  labels: z.array(z.string()),
  assignee: z.string().nonempty(),
  reporter: z.string().nonempty(),
  priority: z.nativeEnum(TaskLevelEnum).nullable(),
  effort: z.string().nullable(),
  sprintId: z.string().nonempty(),
  type: z.nativeEnum(IssueEnum),
  spaceId: z.string().nonempty(),
  dueDate: z.date(),
  access: z.nativeEnum(SpaceAccessEnum),
  epic: z.string(),
});

export type TTicket = z.infer<typeof ticketSchema>;

export const defaultTicket: TTicket = {
  name: "",
  description: "",
  labels: [],
  access: SpaceAccessEnum.Public,
  assignee: "",
  reporter: "",
  priority: null,
  effort: "",
  sprintId: "",
  type: IssueEnum.Task,
  spaceId: "",
  dueDate: new Date(),
  epic: "",
};
