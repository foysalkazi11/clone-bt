import { TaskFragment } from "@type/graphql";

type ProjectStateQuery = any;
export type TProjectStatus = ProjectStateQuery["getAllProjectState"][number];
export type TTicket = TaskFragment;
