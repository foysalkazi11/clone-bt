import React, { Fragment } from "react";

import { faUser, faPen, faLocationDot, faClock } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Table from "@atomic/molecules/TableX/Table.component";
import { useReactTable, getCoreRowModel, createColumnHelper } from "@tanstack/react-table";

import styles from "../Profile.module.scss";

const Summary = () => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Fragment>
      <div className={styles.profile}>
        <div>
          <h3>June Cha</h3>
          <span>wahidhouqe@gmail.com</span>
        </div>
        <div className="flex">
          <Icon icon={faLocationDot} />
          <p>
            1234 W Peachtree St. Atlanta, GA 32223
            <br />
            (678) 464-5404
          </p>
        </div>
        <div className="flex">
          <Icon icon={faClock} />
          <p>4.19.20 at 8:45 pm</p>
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
    size: 250,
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
