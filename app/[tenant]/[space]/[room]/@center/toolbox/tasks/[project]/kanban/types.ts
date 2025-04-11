import { ProjectStateQuery, TaskFragment } from "@type/graphql";

export type TProjectStatus = ProjectStateQuery["getAllProjectState"][number];
export type TTicket = TaskFragment;
