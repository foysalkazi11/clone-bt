import { createColumnHelper } from "@tanstack/react-table";
import { GetAllMembersQuery } from "@type/graphql";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";

type User = GetAllMembersQuery["getAllMembersOfASpace"]["users"][number];

const columnHelper = createColumnHelper<User>();
export const columns = [
  columnHelper.accessor("member", {
    cell: (info) => {
      const member = info.getValue();
      return (
        <span className={styles.name}>
          <Avatar src={member?.image} size={30} className="mr-10" />
          {member?.firstName + " " + member?.lastName}
        </span>
      );
    },
    header: () => "Full Name",
  }),
  columnHelper.accessor("member", {
    cell: (info) => "03.24.20 at 8:47 am",
    header: () => "Member Date",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.firstName + " " + info.getValue()?.lastName,
    header: () => "Location",
  }),
  columnHelper.accessor("roleType", {
    cell: (info) => info.getValue(),
    header: () => "Member Type",
  }),
  columnHelper.accessor("member", {
    cell: (info) => info.getValue()?.email,
    header: () => "Email Id",
  }),
  columnHelper.accessor("member", {
    cell: (info) => "(710) 416-8613",
    header: () => "Phone",
  }),
];
