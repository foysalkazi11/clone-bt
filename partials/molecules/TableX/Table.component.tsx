import React from "react";
import { Table as TableType, flexRender } from "@tanstack/react-table";

import styles from "../Table/Table.module.scss";
import Pagination from "../Pagination/Pagination.component";

interface TableProps {
  /** Table data */
  table: TableType<any>;
  /** To show pagination */
  pagination?: boolean;
  /** To apply custom classname */
  className?: string;
}

const Table = (props: TableProps) => {
  const { table, pagination = false, className } = props;

  return (
    <div className={`${className} ${styles.tableWrapper}`}>
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} style={{ width: header.getSize() }}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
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
          <Pagination table={table} />
        </div>
      )}
    </div>
  );
};

export default Table;
