"use client";
import { useMutation, useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  ISSUE_TYPES,
  PRIORITY_LEVELS,
} from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  faEllipsisV,
  faCommentLines,
  faTrash,
} from "@fortawesome/pro-regular-svg-icons";
import {
  DELETE_TASK,
  GET_TASKS_FOR_ALL_PROJECTS,
} from "@graphql/tasks.graphql";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  PaginationState,
  Row,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { TaskFragment } from "@type/graphql";
import { getAvatarPath } from "configs/images";
import useNavigation from "hooks/useNavigation";
import { useSearchParams } from "next/navigation";

import React, { Fragment, useState } from "react";
import routes from "routes";
import getUserName from "utils/string/userName";
import IconButton from "@atomic/ui/button/icon/IconButton.component";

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

  const searchParams = useSearchParams();
  const navigate = useNavigation();
  const { data } = useQuery(GET_TASKS_FOR_ALL_PROJECTS, {
    variables: {
      input: {
        limit: pageSize,
        page: pageIndex,
      },
    },
  });
  const [deleteTask] = useMutation(DELETE_TASK);

  const onTaskClick = (row: Row<TaskFragment>) => {
    const task = row.original;
    navigate.push(
      navigate.toSpace({
        page: routes.library.tasks,
        extension: ["task", task.sprintId.projectId._id],
        queryParams: {
          type: searchParams.get("type") || "Tasks",
          ticket: task._id,
        },
      }),
    );
  };

  const onDeleteTask = (taskId: string) => {
    deleteTask({
      variables: {
        taskId,
      },
      update: (cache) => {
        cache.evict({ id: `Task:${taskId}` });
      },
    });
  };

  const table = useReactTable({
    data: data?.getAllTasksForMyProjects || [],
    columns: getColumns(tenant, onDeleteTask),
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
    <Fragment>
      <p className="my-4">
        {data?.getAllTasksForMyProjects.length || 0} Results
      </p>
      <Table table={table} onRowClick={onTaskClick} />
    </Fragment>
  );
};

export default Tasks;

const columnHelper = createColumnHelper<TaskFragment>();
const getColumns = (tenant: string, onDeleteTask: (taskId: string) => void) => [
  columnHelper.accessor("type", {
    header: "Type",
    size: 70,
    cell: (info) => {
      const type = ISSUE_TYPES[info.getValue()];
      return (
        <Icon
          icon={type.icon}
          color={type.color}
          size={18}
          className="translate-x-4"
        />
      );
    },
  }),
  columnHelper.accessor("taskId", {
    header: "Description",
    cell: (info) => `${info.getValue()} ${info.row.original.name}`,
  }),
  columnHelper.accessor("assignee", {
    header: "Assignee",
    size: 120,
    cell: (info) => {
      const avatar = getAvatarPath(tenant, info.getValue()._id, {
        domain: true,
      });
      return (
        <h6 className="flex gap-1 items-center capitalize line-clamp-1">
          <Avatar src={avatar} size={30} />
          {getUserName(info.getValue()).slice(0, 50)}
        </h6>
      );
    },
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    size: 100,
    cell: (info) => {
      const priority = PRIORITY_LEVELS[info.getValue()!];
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
    cell: (info) => <p className="uppercase">{info.getValue()}</p>,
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
      <Menu
        items={[
          {
            title: "Delete",
            icon: faTrash,
            handler() {
              onDeleteTask(info.getValue());
            },
          },
        ]}
      >
        <IconButton icon={faEllipsisV} size={18} variant="fade" />
      </Menu>
    ),
  }),
];
