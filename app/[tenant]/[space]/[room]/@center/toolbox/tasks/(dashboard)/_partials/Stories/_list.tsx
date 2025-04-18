import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  ISSUE_TYPES,
  PRIORITY_LEVELS,
} from "@atomic/pages/toolbox/tasks/data/Backlog";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import { TStory } from "@atomic/pages/toolbox/tasks/types";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faCommentLines, faEllipsisV } from "@fortawesome/pro-solid-svg-icons";
import { GET_TASKS_FOR_ALL_PROJECTS } from "@graphql/tasks.graphql";
import {
  PaginationState,
  SortingState,
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  Row,
  createColumnHelper,
} from "@tanstack/react-table";
import { TaskFragment } from "@type/graphql";
import { getAvatarPath } from "configs/images";
import { format, parseISO } from "date-fns";
import useNavigation from "hooks/useNavigation";
import { useParams, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import routes from "routes";
import getUserName from "utils/string/userName";

interface StoryListProps {
  stories: TStory[];
  total: number;
}

const StoryList = (props: StoryListProps) => {
  const { stories, total } = props;
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const [sorting, setSorting] = useState<SortingState>([]);

  const params = useParams<Params>();
  const navigate = useNavigation();
  const searchParams = useSearchParams();

  const { data } = useQuery(GET_TASKS_FOR_ALL_PROJECTS, {
    variables: {
      input: {
        limit: pageSize,
        page: pageIndex,
      },
    },
  });

  const table = useReactTable({
    data: stories,
    columns: getColumns(params.tenant),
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

  const onTaskClick = (row: Row<TStory>) => {
    const story = row.original;
    navigate.push(
      navigate.toSpace({
        page: routes.library.tasks,
        extension: ["story", story.storyType.toLowerCase()],
        queryParams: {
          type: searchParams.get("type") || "tasks",
          storyId: story._id,
        },
      }),
    );
  };

  return (
    <Table
      table={table}
      totalCount={total}
      pagination={pageSize < total}
      onRowClick={onTaskClick}
    />
  );
};

const columnHelper = createColumnHelper<TStory>();
const getColumns = (tenant: string, statuses?: any[]) => [
  columnHelper.accessor("storyType", {
    header: "Type",
    size: 70,
    cell: (info) => {
      const type = STORY_TYPE[info.getValue()];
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
  columnHelper.accessor("id", {
    header: "Key",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("name", {
    header: "Description",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("owner", {
    header: "Author",
    size: 120,
    cell: (info) => {
      const avatar = getAvatarPath(tenant, info.getValue()!._id, {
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
  columnHelper.accessor("parentId", {
    header: "Created In",
    size: 120,
    cell: (info) => info.getValue()?.name,
  }),
  columnHelper.accessor("createdAt", {
    header: "Created",
    size: 100,
    cell: (info) => {
      const date = parseISO(info.getValue());
      return format(date, "MMM dd, yyyy");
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

export default StoryList;
