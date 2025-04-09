"use client";
import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  ISSUE_TYPES,
  PRIORITY_LEVELS,
} from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  faEllipsisV,
  faCommentLines,
} from "@fortawesome/pro-regular-svg-icons";
import { GET_TASKS_FOR_ALL_PROJECTS } from "@graphql/tasks.graphql";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { TaskFragment } from "@type/graphql";
import { getAvatarPath } from "configs/images";

import React, { useState } from "react";

interface TasksProps {
  tenant: string;
}
const Tasks = (props: TasksProps) => {
  const { tenant } = props;
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const [sorting, setSorting] = useState<SortingState>([]);

  const { data } = useQuery(GET_TASKS_FOR_ALL_PROJECTS, {
    variables: {
      input: {
        limit: pageSize,
        page: pageIndex,
      },
    },
  });

  const table = useReactTable({
    data: data?.getAllTasksForMyProjects || [],
    columns: getColumns(tenant),
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    state: {
      pagination: { pageIndex, pageSize },
      sorting,
    },
  });

  return (
    <section className="px-8">
      <p className="my-4">325 Results</p>
      <Table table={table} />
    </section>
  );
};

export default Tasks;

const columnHelper = createColumnHelper<TaskFragment>();
const getColumns = (tenant: string, statuses?: any[]) => [
  columnHelper.accessor("type", {
    header: "",
    size: 50,
    enableSorting: false,
    cell: (info) => {
      const type = ISSUE_TYPES[info.getValue()];
      return (
        <div className="">
          <Icon icon={type.icon} color={type.color} size={18} />
        </div>
      );
    },
  }),
  columnHelper.accessor("taskId", {
    header: "Description",
    cell: (info) => `${info.getValue()} ${info.row.original.name}`,
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    size: 100,
    cell: (info) => {
      const priority = PRIORITY_LEVELS[info.getValue()!];
      console.log(priority);
      return (
        <p className="text-sm font-medium flex items-center gap-1">
          <Icon icon={priority.icon} color={priority.color} size={18} />
          {priority.label}
        </p>
      );
    },
  }),
  columnHelper.accessor("sprintId.projectId.name", {
    header: "Project",
    size: 120,
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("projectStateId", {
    header: "Status",
    size: 100,
    cell: (info) => "TODO",
  }),
  columnHelper.accessor("assignee", {
    header: "",
    size: 50,
    enableSorting: false,
    cell: (info) => {
      const avatar = getAvatarPath(tenant, info.getValue()._id, {
        domain: true,
      });
      return <Avatar src={avatar} size={30} />;
    },
  }),
  columnHelper.accessor("_id", {
    header: () => null,
    size: 40,
    enableSorting: false,
    cell: (info) => (
      <Menu items={[]}>
        <Icon icon={faCommentLines} size={18} />
      </Menu>
    ),
  }),
  columnHelper.accessor("_id", {
    header: () => null,
    size: 40,
    enableSorting: false,
    cell: (info) => (
      <Menu items={[]}>
        <Icon icon={faEllipsisV} size={18} />
      </Menu>
    ),
  }),
];
