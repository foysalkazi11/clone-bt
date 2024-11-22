/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  faArrowLeftLong,
  faFolders,
  faMessagePen,
  faSack,
} from "@fortawesome/pro-light-svg-icons";
import React, { useMemo, useState } from "react";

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
import {
  GetSpaceInviteInfoQuery,
  InviteType,
  RequestsQuery,
} from "@type/graphql";
import { useParams, useRouter } from "next/navigation";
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
import { GET_REQUESTING_PARTICIPANTS } from "@graphql/participant.graphql";
import { format } from "date-fns";
import { SPACE_ICON } from "data/spaces";
import TippyTooltip from "library/tippy";
import Link from "next/link";
import { link } from "fs";
import getLocation from "./utils/getLocation";

export type TRequestList = RequestsQuery["getInviteInfo"]["invites"][number];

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

  const { data } = useQuery(GET_REQUESTING_PARTICIPANTS, {
    variables: {
      input: {
        limit: pageSize,
        page: pageIndex,
        spaceId: params?.space,
      },
    },
  });
  const requests: TRequestList[] = data?.getInviteInfo.invites || [];
  const total = 20;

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
    <SettingPageWrapper
      headerProps={{
        middleText: "Participants",
      }}
    >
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
          pagination={total! > pageSize}
          totalCount={total}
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
  columnHelper.accessor("userId", {
    header: () => "Full Name",
    cell: (info) => {
      const member = info.getValue();
      if (member.firstName || member.lastName)
        return `${member.firstName} ${member.lastName}`;
      return member?.displayName || "Unknown";
    },
  }),
  columnHelper.accessor("createdAt", {
    header: () => "Date",
    cell: (info) => {
      const formattedDate = format(
        new Date(info.getValue()),
        "MM.dd.yy 'at' h:mm a",
      );
      return formattedDate;
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Location",
    cell: (info) => {
      const params = useParams<Params>();
      const row = info.row.original;
      const inheritance = useMemo(() => {
        return getLocation(row, params);
      }, [params, row]);

      return (
        <TippyTooltip content={inheritance.breadcrumb}>
          <Link href={inheritance?.link} className={styles.post__space}>
            {inheritance?.source}
          </Link>
        </TippyTooltip>
      );
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Name",
    cell: (info) => {
      const row = info.row.original;
      const [icon, name] = useMemo(() => {
        if (row.inviteType === InviteType.Space) {
          return [SPACE_ICON[row.spaceId?.spaceType || ""], row.spaceId?.name];
        }
        return [faSack, "Hello"];
      }, [row]);
      return (
        <span>
          <Icon icon={icon} size={16} className="mr-5" />
          {name}
        </span>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: () => "Status",
  }),
  columnHelper.accessor("userId._id", {
    enableSorting: false,
    cell: (info) => {
      return <IconButton icon={faCommentLines} />;
    },
    header: () => "",
    size: 50,
  }),
  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      return <IconButton icon={faEllipsisV} />;
    },
    header: () => "",
    size: 50,
  }),
];
