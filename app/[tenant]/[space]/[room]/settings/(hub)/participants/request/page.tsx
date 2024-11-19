"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import { faArrowLeftLong } from "@fortawesome/pro-light-svg-icons";
import React, { useState } from "react";

import styles from "./page.module.scss";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
  createColumnHelper,
} from "@tanstack/react-table";
import { useQuery } from "@apollo/client";
import { GET_SPACE_INVITE_INFO } from "@graphql/invited.graphql";
import { GetSpaceInviteInfoQuery } from "@type/graphql";
import { useRouter } from "next/navigation";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import RowSelect from "@atomic/molecules/Table/partials/RowSelect/RowSelect.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCommentLines,
  faEllipsisV,
} from "@fortawesome/pro-regular-svg-icons";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { Streams } from "@atomic/organism/Streams/Streams.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ConversationPage from "@atomic/pages/direct-message";
import Messages from "@atomic/pages/direct-message/partials/Messages";

type TRequestList =
  GetSpaceInviteInfoQuery["getSpaceInviteInfo"]["spaceInvites"][number];

const InvitedList = ({ params }: PageProps) => {
  const { space } = params;

  const [showMessages, setShowMessages] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });

  const spaceId = params?.space !== "home" ? params?.space : "";

  const { data } = useQuery(GET_SPACE_INVITE_INFO, {
    variables: {
      input: {
        limit: pageSize,
        page: pageIndex,
        spaceId: spaceId,
      },
    },
    skip: space === "home",
  });
  const requests =
    (data?.getSpaceInviteInfo?.spaceInvites as TRequestList[]) || [];

  const router = useRouter();

  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  const table = useReactTable({
    data: requests,
    columns: REQUESTS_COLUMN,
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      rowSelection,
    },
  });

  return (
    <SettingPageWrapper>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <div className={styles.settings__headerLeft}>
            <FilterWithInput
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              handleFilterButtonClick={toggleFilterPanel}
            />
          </div>
          <button
            className={styles.settings__button}
            onClick={() => router.back()}
          >
            <Icon icon={faArrowLeftLong} />
            <p className={styles.settings__button__text}>Participants</p>
          </button>
        </div>
        <Table
          table={table}
          pagination={data?.getSpaceInviteInfo.total! > pageSize}
          totalCount={data?.getSpaceInviteInfo.total}
        />
      </div>
      <Panel
        float
        always
        width="200px"
        icon={faCommentLines}
        direction="right"
        open={showMessages}
        onToggle={() => setShowMessages((prev) => !prev)}
      >
        <Actionbar title="Admin Stream" />
        <Messages loading={false} conversations={[]} />
        {/* <div className={styles.thread}>
          <div className={styles.thread__container}>
            <MessageThread />
          </div>
        </div> */}
      </Panel>
    </SettingPageWrapper>
  );
};

export default InvitedList;

const columnHelper = createColumnHelper<TRequestList>();
const REQUESTS_COLUMN = [
  columnHelper.accessor("_id", {
    enableSorting: false,
    header: ({ table }) => (
      <RowSelect
        {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
        }}
      />
    ),
    cell: ({ row }) => (
      <div className="px-1">
        <RowSelect
          {...{
            checked: row.getIsSelected(),
            disabled: !row.getCanSelect(),
            indeterminate: row.getIsSomeSelected(),
            onChange: row.getToggleSelectedHandler(),
          }}
        />
      </div>
    ),
    size: 70,
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => "Wahid",
    header: () => "Full Name",
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => "Wahid",
    header: () => "Date",
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => "Wahid",
    header: () => "Type",
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => "Wahid",
    header: () => "Description",
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => "Wahid",
    header: () => "Status",
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => {
      return <IconButton icon={faCommentLines} />;
    },
    header: () => "",
    size: 50,
  }),
  columnHelper.accessor("role", {
    enableSorting: false,
    cell: (info) => {
      return <IconButton icon={faEllipsisV} />;
    },
    header: () => "",
    size: 50,
  }),
];
