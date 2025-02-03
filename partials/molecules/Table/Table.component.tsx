import React from "react";
import { flexRender, Table as TableType } from "@tanstack/react-table";

import styles from "./Table.module.scss";
import Pagination from "../Pagination/Pagination.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCaretUp,
  faCaretDown,
  faAnglesUpDown,
} from "@fortawesome/pro-solid-svg-icons";

interface TableProps {
  table: TableType<any>;
  pagination?: boolean;
  totalCount?: number;
  className?: string;
}

const Table = (props: TableProps) => {
  const { table, pagination, totalCount = 0 } = props;
  return (
    <div className={[styles.tableWrapper, props.className].join(" ")}>
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((headerGroup, index1) => (
            <tr key={headerGroup.id + index1}>
              {headerGroup.headers.map((header, index2) => {
                const sortable = header.column.getCanSort();
                const sortType = header.column.getIsSorted();
                return (
                  <th
                    key={header.id + index2}
                    className={
                      sortable ? styles.sort__enable : styles.sort__disable
                    }
                    /** For setting the column size */
                    style={{ width: header.getSize() }}
                    /** For sorting by column */
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                    {sortable && (
                      <Icon
                        className="ml-10"
                        icon={
                          sortType
                            ? sortType === "asc"
                              ? faCaretUp
                              : faCaretDown
                            : faAnglesUpDown
                        }
                      />
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, index) => (
            <tr key={row.id + index}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {pagination && (
        <div className={styles.table__pagination}>
          <Pagination table={table} totalCount={totalCount} />
        </div>
      )}
    </div>
  );
};

export default Table;
