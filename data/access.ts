import { SpaceAccessEnum } from "@type/graphql";

export const CONTENT_ACCESS = [
  { id: "Open", value: SpaceAccessEnum.Public },
  { id: "Private", value: SpaceAccessEnum.Private },
  { id: "Secret", value: SpaceAccessEnum.Secret },
];
