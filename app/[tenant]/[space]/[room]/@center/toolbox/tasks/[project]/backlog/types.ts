import { z } from "zod";
import { addDays } from "date-fns";
import { TasksQuery } from "@type/graphql";

enum SprintDuration {
  OneWeek = "1",
  TwoWeeks = "2",
  ThreeWeeks = "3",
  FourWeeks = "4",
  Custom = "custom",
}

export const DURATION_OPTIONS = [
  { id: "1 Week", value: SprintDuration.OneWeek },
  { id: "2 Weeks", value: SprintDuration.TwoWeeks },
  { id: "3 Weeks", value: SprintDuration.ThreeWeeks },
  { id: "4 Weeks", value: SprintDuration.FourWeeks },
  { id: "Custom", value: SprintDuration.Custom },
];

export const activateQueueSchema = z.object({
  sprintGoal: z.string().optional(),
  startDate: z.date(),
  endDate: z.date(),
  duration: z.nativeEnum(SprintDuration),
});

export type TActivateQueue = z.infer<typeof activateQueueSchema>;

export const queueDefault: TActivateQueue = {
  sprintGoal: "",
  startDate: new Date(),
  endDate: addDays(new Date(), 7),
  duration: SprintDuration.OneWeek,
};

export type TTask = TasksQuery["getAllTasksForASprint"][number];

export enum DragTypeEnum {
  Task = "Task",
  Sprint = "Sprint",
}
