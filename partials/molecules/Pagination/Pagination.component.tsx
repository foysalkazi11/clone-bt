import React, { useMemo } from "react";
import styles from "./Pagination.module.scss";
import { Table } from "@tanstack/react-table";

interface PaginationProps {
  table: Table<any>;
}

const PAGE_COUNT = 8;

const Pagination = (props: PaginationProps) => {
  const { table } = props;
  const currentPage = table.getState().pagination.pageIndex;
  const pages = useMemo(() => {
    const array = [];
    var currentPage = 1; // Current page
    var totalPages = 10; // Total number of pages
    var maxPagesToShow = 5; // Maximum number of page numbers to show

    var startPage = 1;
    var endPage = totalPages;

    if (totalPages > maxPagesToShow) {
      var middle = Math.ceil(maxPagesToShow / 2);
      startPage = Math.max(currentPage - middle + 1, 1);
      endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

      if (endPage - startPage < maxPagesToShow - 1) {
        startPage = endPage - maxPagesToShow + 1;
      }
    }

    return [1, 2, 3, "...", 8];
  }, []);

  return (
    <ul className={styles.pagination}>
      {pages.map((page) => (
        <li key={page} className={styles.pagination_active}>
          <button onClick={() => table.setPageIndex(page as number)}>{page}</button>
        </li>
      ))}
    </ul>
  );
};

export default Pagination;
