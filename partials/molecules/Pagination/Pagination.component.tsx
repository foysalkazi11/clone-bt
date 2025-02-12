import React, { useMemo } from "react";
import styles from "./Pagination.module.scss";
import { Table } from "@tanstack/react-table";
import { usePagination, DOTS } from "hooks/interface/usePagination";

interface PaginationProps {
  table: Table<any>;
  totalCount?: number;
}

const PAGE_COUNT = 8;

const Pagination = (props: PaginationProps) => {
  const { table, totalCount = 1 } = props;
  const currentPage = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const paginationRange = usePagination({ currentPage, pageSize, totalCount });
  // console.log({ paginationRange, currentPage });

  if (!paginationRange) {
    return null;
  }
  if (currentPage === 0 || paginationRange?.length < 2) {
    return null;
  }
  // const pages = useMemo(() => {
  //   const array = [];
  //   var currentPage = 1; // Current page
  //   var totalPages = 10; // Total number of pages
  //   var maxPagesToShow = 5; // Maximum number of page numbers to show

  //   var startPage = 1;
  //   var endPage = totalPages;

  //   if (totalPages > maxPagesToShow) {
  //     var middle = Math.ceil(maxPagesToShow / 2);
  //     startPage = Math.max(currentPage - middle + 1, 1);
  //     endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

  //     if (endPage - startPage < maxPagesToShow - 1) {
  //       startPage = endPage - maxPagesToShow + 1;
  //     }
  //   }

  //   return [1, 2, 3, "...", 8];
  // }, []);

  return (
    <ul className={styles.pagination}>
      {paginationRange.map((page) => {
        if (page === DOTS) {
          return <li key={page}>{DOTS}</li>;
        }
        return (
          <li
            key={page}
            className={`${page === currentPage ? styles.pagination__active : ""}`}
          >
            <button onClick={() => table.setPageIndex(page as number)}>
              {page}
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default Pagination;
