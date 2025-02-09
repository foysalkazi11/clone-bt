import { GetSpaceMapQuery } from "@type/graphql";

export type Tree = GetSpaceMapQuery["getSpaceTree"][number];
export type RoomNode = Tree["children"][number];
