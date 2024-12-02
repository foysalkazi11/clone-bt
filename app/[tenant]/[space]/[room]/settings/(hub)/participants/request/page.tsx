/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import {
  faPaperPlane,
  faDoorOpen,
  faSack,
  faCommentLines,
  faEllipsis,
} from "@fortawesome/pro-light-svg-icons";
import React, { useEffect, useMemo, useState } from "react";

import styles from "./page.module.scss";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
  createColumnHelper,
} from "@tanstack/react-table";
import {
  useApolloClient,
  useLazyQuery,
  useMutation,
  useQuery,
} from "@apollo/client";
import {
  ChatHistoryEnum,
  FilterInviteInput,
  InviteStatusType,
  InviteType,
  JoinDateFilterObject,
  RequestsQuery,
  RoleType,
} from "@type/graphql";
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
  GET_ADMIN_STREAM,
  GET_CONVERSATION,
  GET_MESSAGE_STREAM,
  START_CONVERSATION,
} from "@graphql/direct-message.graphql";
import ToggleMenu from "../partials/ToggleMenu";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import useFilterCriteria from "./hooks/useFilterCriteria";
import useFilter from "./hooks/useFilter";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import arrangeUserInput from "./utils/arrangeUserInput";
import useDebounce from "hooks/useDebounce";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import getUserName from "utils/string/userName";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useSpace } from "context/Space.context";

export type TRequestList = RequestsQuery["getInviteInfo"]["invites"][number];

const InvitedList = ({ params }: PageProps) => {
  const { space } = params;

  const router = useRouter();
  const pathname = usePathname();

  const [selected, setSelected] = useState<TSelectedMessage | null>(null);
  const [conversation, setConversation] = useState("");
  const [showMessages, setShowMessages] = useState(false);

  const [searchInput, setSearchInput] = useState("");
  const debounceValue = useDebounce(searchInput, 1000);

  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });

  const { addTag, removeTag, isTagExist, allTags } = useFilter();
  const criterias = useFilterCriteria();

  const { data: admin } = useQuery(GET_ADMIN_ID, {
    variables: {
      input: {
        spaceId: params.space,
      },
    },
  });

  // const { data: conversations } = useQuery(GET_CONVERSATION, {
  //   variables: {
  //     input: {
  //       space: space,
  //       room: params.room !== "room" ? params.room : "",
  //       adminContextId: admin?.getAdminChatReference,
  //       limit: 10,
  //       nextToken: "",
  //     },
  //   },
  // });

  // console.log(debounceValue);

  const [getRequests, { data }] = useLazyQuery(GET_REQUESTING_PARTICIPANTS);

  useEffect(() => {
    const filters = arrangeUserInput(allTags);
    console.log(filters);
    getRequests({
      variables: {
        input: {
          limit: pageSize,
          page: pageIndex,
          spaceId: params?.space,
          filterInvite: filters,
        },
      },
    });
  }, [allTags, getRequests, pageIndex, pageSize, params?.space]);

  useEffect(() => {
    addTag({ filterCriteria: "Search Text", value: debounceValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  const requests: TRequestList[] = data?.getInviteInfo.invites || [];
  const total = 20;

  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  const table = useReactTable({
    data: requests,
    columns: getColumns(
      admin?.getAdminChatReference!,
      setShowMessages,
      setConversation,
      setSelected,
    ),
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

  console.log(selected);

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
        <FilterResultWithMenu
          filterResults={data?.getInviteInfo.total!}
          tags={{
            criteria: allTags,
            removeHandler: removeTag,
          }}
        />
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
          // {...(chatId ? { onBack: () => pathname } : {})}
        />
        <div className={styles.thread}>
          <div className={styles.thread__container}>
            <MessageThread
              conversation={selected?.parent?.chatId!}
              defaultSelected={selected || undefined}
              // parentConversation="67485539d18470c026bb8f86"
            />
          </div>
        </div>
        {/* 
        {conversation !== "" ? (
          <div className={styles.thread}>
            <div className={styles.thread__container}>
              <MessageThread
                // conversation={conversation}
                defaultSelected={selected || undefined}
                // parentConversation="67485539d18470c026bb8f86"
              />
            </div>
          </div>
        ) : (
          <Messages
            isAdmin
            loading={false}
            conversations={conversations?.listChatData.participants || []}
          />
        )} */}
      </Panel>
      <Panel
        float
        always={false}
        width="100px"
        icon={faFilter}
        direction="right"
        open={isOpenFilterPanel}
        onToggle={toggleFilterPanel}
        className={styles.panel}
      >
        <FilteringOptions
          onClose={() => setIsOpenFilterPanel(false)}
          isTagExist={isTagExist}
          addTag={addTag}
          spaceSlug={space}
          filterCriteriaOption={criterias}
        />
      </Panel>
    </SettingPageWrapper>
  );
};

export default InvitedList;

const columnHelper = createColumnHelper<TRequestList>();
const getColumns = (
  adminId: string,
  setShowMessages: Dispatch<boolean>,
  setShowChat: Dispatch<string>,
  setSelected: Dispatch<TSelectedMessage | null>,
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
    size: 220,
    cell: (info) => {
      const member = info.getValue();
      const { slug } = useTenant();
      return (
        <div className={styles.nameContainer}>
          <Avatar
            src={imagePaths.profile(slug, member._id, "avatar", true)}
            size={30}
          />
          <p>
            <span className={styles.nameContainer__name}>
              {getUserName(member)}
            </span>
            <span className={styles.nameContainer__email}>
              {info.row.original.role?.toLocaleLowerCase()}
            </span>
          </p>
        </div>
      );
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Type",
    size: 80,
    cell: (info) => (
      <Icon style={{ textAlign: "center" }} icon={faPaperPlane} size={16} />
    ),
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
    size: 200,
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
  columnHelper.accessor("_id", {
    header: () => {
      return <IconButton icon={faCommentLines} />;
    },
    cell: (info) => {
      const { id } = useSpace();
      const [createChat] = useMutation(START_CONVERSATION);
      const [getContextMessage] = useLazyQuery(GET_ADMIN_STREAM);
      return (
        <IconButton
          icon={faCommentLines}
          onClick={async () => {
            const messages = await getContextMessage({
              variables: {
                input: {
                  limit: 1,
                  space: id,
                  inviteId: info.getValue(),
                },
              },
            });
            const inviteChat = messages.data?.listAdminMessages.items[0];
            if (!inviteChat) return;
            setSelected({
              // @ts-ignore
              parent: inviteChat,
              sibling: null,
            });
            setShowMessages(true);
            setShowChat(inviteChat.chatId!);
          }}
        />
      );
    },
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
          <IconButton icon={faEllipsis} />
        </Menu>
      );
    },
  }),
];
