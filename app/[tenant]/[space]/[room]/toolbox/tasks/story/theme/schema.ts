import { SpaceAccessEnum } from "@type/graphql";
import { z } from "zod";

export const themeSchema = z.object({
  name: z.string().min(1),
  mission: z.string().nullable(),
  vision: z.string().nullable(),
  goal: z.string().nullable(),
  author: z.string().nonempty(),
  owner: z.string().nonempty(),
  space: z.string().nonempty(),
  access: z.nativeEnum(SpaceAccessEnum),
});

export type TTheme = z.infer<typeof themeSchema>;

export const defaultTheme: TTheme = {
  name: "",
  mission: "",
  vision: "",
  goal: "",
  author: "",
  owner: "",
  space: "",
  access: SpaceAccessEnum.Public,
};
