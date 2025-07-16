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
import {
  faCommentLines,
  faEllipsisV,
  faTrash,
} from "@fortawesome/pro-solid-svg-icons";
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
import { set } from "lodash";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import routes from "routes";
import getUserName from "utils/string/userName";

interface StoryListProps {
  stories: TStory[];
  total: number;
  loading: boolean;
  onFetchMore: () => void;
  onDeleteStory: (storyId: string) => void;
}

const StoryList = (props: StoryListProps) => {
  const { stories, total, onFetchMore, onDeleteStory } = props;
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 6,
  });
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pageStories, setPageStories] = useState<TStory[]>([]);
  const params = useParams<Params>();
  const navigate = useNavigation();
  const searchParams = useSearchParams();

  useEffect(() => {
    const offset = (pageIndex - 1) * pageSize;
    const end = offset + pageSize;
    async function getStories() {
      await onFetchMore();
      setPageStories(stories.slice(offset, end));
    }
    const storiesSlice = stories.slice(offset, end);
    if (storiesSlice.length === 0) getStories();
    else setPageStories(storiesSlice);
  }, [onFetchMore, pageIndex, pageSize, stories]);

  const table = useReactTable({
    data: pageStories,
    columns: getColumns(params.tenant, onDeleteStory),
    manualPagination: true,
    pageCount: Math.ceil(total / 6) + 1,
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

  const onStoryClick = (row: Row<TStory>) => {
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
      onRowClick={onStoryClick}
    />
  );
};

const columnHelper = createColumnHelper<TStory>();
const getColumns = (
  tenant: string,
  onDeleteStory: (storyId: string) => void,
) => [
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
  columnHelper.accessor("storyId", {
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
        <h6 className="flex gap-1 items-center capitalize">
          <Avatar src={avatar} size={30} />
          <span className="line-clamp-1">
            {getUserName(info.getValue()).slice(0, 50)}
          </span>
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
      <Menu
        items={[
          {
            title: "Delete",
            icon: faTrash,
            handler() {
              onDeleteStory(info.getValue());
            },
          },
        ]}
      >
        <Icon icon={faEllipsisV} size={18} />
      </Menu>
    ),
  }),
];

export default StoryList;
