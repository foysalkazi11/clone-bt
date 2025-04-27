import {
  EffortMethodEnum,
  ProjectTypeEnum,
  SpaceAccessEnum,
} from "@type/graphql";
import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(1),
  story: z.string().nullable(),
  criteria: z.string().nullable(),
  author: z.string().nonempty(),
  owner: z.string().nonempty(),
  space: z.string().nonempty(),
  access: z.nativeEnum(SpaceAccessEnum),
  projectType: z.nativeEnum(ProjectTypeEnum),
  effortMethod: z.nativeEnum(EffortMethodEnum),
});

export type TProject = z.infer<typeof projectSchema>;

export const defaultProject: TProject = {
  name: "",
  story: "",
  criteria: "",
  author: "",
  owner: "",
  space: "",
  access: SpaceAccessEnum.Public,
  projectType: ProjectTypeEnum.TeamAgile,
  effortMethod: EffortMethodEnum.Degree,
};
