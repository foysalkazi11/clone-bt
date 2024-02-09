import { createColumnHelper } from "@tanstack/react-table";
import { GetAllMembersQuery } from "@type/graphql";

type User = GetAllMembersQuery["getAllMembersOfASpace"]["users"][number];

const columnHelper = createColumnHelper<User>();
export const columns = [
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Full Name",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Member Date",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Location",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Member Type",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Email Id",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Phone",
  }),
];
