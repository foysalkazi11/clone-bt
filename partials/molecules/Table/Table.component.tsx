import React, { Fragment, useMemo, useState } from "react";
import {
  ColumnDef,
  PaginationState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import styles from "./Table.module.scss";
import Pagination from "../Pagination/Pagination.component";

interface TableProps {
  pageIndex: number;
  pageSize: number;
  setPagination: Dispatch<PaginationState>;
  data: any[];
  columns: ColumnDef<any, any>[];
}

const Table = (props: TableProps) => {
  const { data, columns, pageIndex, pageSize, setPagination } = props;
  const pagination = {
    pageIndex,
    pageSize,
  };
  // const pagination = useMemo(
  //   () => ({
  //     pageIndex,
  //     pageSize,
  //   }),
  //   [pageIndex, pageSize],
  // );

  const table = useReactTable({
    data: data,
    columns: columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    state: {
      pagination,
    },
    pageCount: 5,
    onPaginationChange: setPagination,
  });

  return (
    <div className={styles.table__wrapper}>
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} style={{ width: header.getSize() }}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.table__pagination}>
        <Pagination table={table} />
      </div>
    </div>
  );
};

export default Table;
