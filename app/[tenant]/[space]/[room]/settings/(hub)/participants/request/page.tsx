/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  faArrowLeftLong,
  faDoorOpen,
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
import { useApolloClient, useMutation, useQuery } from "@apollo/client";
import { ChatHistoryEnum, InviteType, RequestsQuery } from "@type/graphql";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import RowSelect from "@atomic/molecules/Table/partials/RowSelect/RowSelect.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCommentLines,
  faEllipsisV,
  faThumbsDown,
  faThumbsUp,
  faUsers,
} from "@fortawesome/pro-regular-svg-icons";
import Panel from "@atomic/molecules/Panel/Panel.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Messages from "@atomic/pages/direct-message/partials/Messages";
import { GET_REQUESTING_PARTICIPANTS } from "@graphql/participant.graphql";
import { format } from "date-fns";
import { SPACE_ICON } from "data/spaces";
import TippyTooltip from "library/tippy";
import Link from "next/link";
import getLocation from "./utils/getLocation";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  GET_ADMIN_ID,
  ACCEPT_JOIN_REQUEST,
  CANCEL_JOIN_REQUEST,
} from "@graphql/component/Authorization.graphql";
import {
  GET_CONVERSATION,
  START_CONVERSATION,
} from "@graphql/direct-message.graphql";
import ToggleMenu from "../partials/ToggleMenu";
import useStartConversation from "hooks/api/direct-message/useStartConversation";

export type TRequestList = RequestsQuery["getInviteInfo"]["invites"][number];

const InvitedList = ({ params }: PageProps) => {
  const { space } = params;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const chatId = searchParams.get("chatId");

  const [conversation, setConversation] = useState("");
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

  const { data: admin } = useQuery(GET_ADMIN_ID, {
    variables: {
      input: {
        spaceId: params.space,
      },
    },
  });

  const { data: conversations } = useQuery(GET_CONVERSATION, {
    variables: {
      input: {
        space: space,
        room: params.room !== "room" ? params.room : "",
        adminContextId: admin?.getAdminChatReference,
        limit: 10,
        nextToken: "",
      },
    },
  });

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

  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  const table = useReactTable({
    data: requests,
    columns: getColumns(setShowMessages, setConversation),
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
        middleIcon: faUsers,
        middleText: "Participants",
      }}
    >
      <div className={styles.settings}>
        <ToggleMenu />
        <div className={styles.settings__header}>
          <div className={styles.settings__headerLeft}>
            <FilterWithInput
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              handleFilterButtonClick={toggleFilterPanel}
            />
          </div>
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
        className={styles.panel}
        icon={faCommentLines}
        direction="right"
        open={showMessages}
        onToggle={() => {
          setShowMessages((prev) => !prev);
          setConversation("");
        }}
      >
        <Actionbar
          title="Admin Stream"
          {...(chatId ? { onBack: () => pathname } : {})}
        />
        {conversation !== "" ? (
          <div className={styles.thread}>
            <div className={styles.thread__container}>
              <MessageThread conversation={conversation} />
            </div>
          </div>
        ) : (
          <Messages
            isAdmin
            loading={false}
            conversations={conversations?.listChatData.participants || []}
          />
        )}
      </Panel>
    </SettingPageWrapper>
  );
};

export default InvitedList;

const columnHelper = createColumnHelper<TRequestList>();
const getColumns = (
  setShowMessages: Dispatch<boolean>,
  setShowChat: Dispatch<string>,
) => [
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
        if (row.inviteType === InviteType.Room) {
          return [faDoorOpen, row.roomId?.name];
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
    cell: (info) => {
      const router = useRouter();
      const pathname = usePathname();
      const [createChat, { loading }] = useMutation(START_CONVERSATION);
      return (
        <IconButton
          icon={faCommentLines}
          onClick={async () => {
            const response = await createChat({
              variables: {
                input: {
                  chatHistory: ChatHistoryEnum.None,
                  userIds: ["6745aa0f334eb559be0d3b3b", info.getValue()],
                },
              },
            });
            if (!response.data || response.data?.createNewChat === "") return;
            setShowMessages(true);
            setShowChat(response.data.createNewChat);
          }}
        />
      );
    },
    header: () => "",
    size: 50,
  }),
  columnHelper.accessor("_id", {
    header: () => "",
    size: 50,
    cell: (info) => {
      const [approve] = useMutation(ACCEPT_JOIN_REQUEST, {
        update: (cache) => {
          cache.modify({
            id: `Invite:${info.row.original._id}`,
            fields: {
              status() {
                return "ACCEPTED";
              },
            },
          });
        },
      });
      const [decline] = useMutation(CANCEL_JOIN_REQUEST, {
        update: (cache) => {
          cache.modify({
            id: `Invite:${info.row.original._id}`,
            fields: {
              status() {
                return "REJECTED";
              },
            },
          });
        },
      });
      return (
        <Menu
          items={[
            {
              title: "Approve",
              icon: faThumbsUp,
              handler() {
                approve({
                  variables: {
                    inviteId: info.row.original._id ?? "",
                  },
                });
              },
            },
            {
              title: "Decline",
              icon: faThumbsDown,
              handler() {
                decline({
                  variables: {
                    inviteId: info.row.original._id ?? "",
                  },
                });
              },
            },
          ]}
        >
          <IconButton icon={faEllipsisV} />
        </Menu>
      );
    },
  }),
];

// acceptRequestAccess
// cancelRequestSpaceAccess
