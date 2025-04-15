import { SpaceAccessEnum } from "@type/graphql";
import { z } from "zod";

export const megadoSchema = z.object({
  name: z.string().min(1),
  story: z.string().nullable(),
  criteria: z.string().nullable(),
  author: z.string().nonempty(),
  owner: z.string().nonempty(),
  space: z.string().nonempty(),
  access: z.nativeEnum(SpaceAccessEnum),
});

export type TMegado = z.infer<typeof megadoSchema>;

export const defaultMegado: TMegado = {
  name: "",
  story: "",
  criteria: "",
  author: "",
  owner: "",
  space: "",
  access: SpaceAccessEnum.Public,
};
