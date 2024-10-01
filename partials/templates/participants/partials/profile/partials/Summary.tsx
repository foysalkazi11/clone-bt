import React, { Fragment } from "react";

import { faUser, faPen, faLocationDot, faClock } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Table from "@atomic/molecules/TableX/Table.component";
import { useReactTable, getCoreRowModel, createColumnHelper } from "@tanstack/react-table";

import styles from "../Profile.module.scss";
import { format, parseISO } from "date-fns";

const Summary = (member: FilterUser) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const inputDate = parseISO(member?.createdAt);
  const date = format(inputDate, "MM.dd.yy 'at' h:mm a");

  return (
    <Fragment>
      <div className={styles.profile}>
        <div>
          <h3>{member?.displayName}</h3>
          <span>{member?.email}</span>
        </div>
        <div className="flex">
          <Icon icon={faLocationDot} />
          <p>
            {member?.location ?? "Unknown Location"}
            <br />
            {member?.phoneNumber ?? "Unknown Number"}
          </p>
        </div>
        <div className="flex">
          <Icon icon={faClock} />
          <p>{date}</p>
        </div>
      </div>
      <Table table={table} className="mt-30" />
    </Fragment>
  );
};

export default Summary;

const data = [
  {
    activity: "30 Day Contribution",
    type: "Event",
    date: "05.19.20",
    amount: "$99.00",
  },
  {
    activity: "30 Day Contribution2",
    type: "Shop",
    date: "06.19.20",
    amount: "$13.99",
  },
  {
    activity: "30 Day Contribution3",
    type: "Event",
    date: "05.19.20",
    amount: "$99.00",
  },
];

const columnHelper = createColumnHelper<(typeof data)[number]>();
export const columns = [
  columnHelper.accessor("activity", {
    cell: (info) => info.getValue(),
    header: "Activity",
    // size: 250,
  }),
  columnHelper.accessor("type", {
    cell: (info) => info.getValue(),
    header: "Type",
    size: 100,
  }),
  columnHelper.accessor("date", {
    cell: (info) => info.getValue(),
    header: "Date",
    size: 100,
  }),
  columnHelper.accessor("amount", {
    cell: (info) => info.getValue(),
    header: "Amount",
    size: 100,
  }),
];
