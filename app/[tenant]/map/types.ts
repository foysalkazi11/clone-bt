import { SpaceTreeQuery } from "@type/graphql";

export type Tree = SpaceTreeQuery["getSpaceTree"][number];
export type RoomNode = Tree["children"][number];
