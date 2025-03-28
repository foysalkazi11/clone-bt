import { ProjectStateQuery } from "@type/graphql";

export type TProjectStatus = ProjectStateQuery["getAllProjectState"][number];
