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
} from "@tanstack/react-table";
import { useLazyQuery, useQuery } from "@apollo/client";
import { RequestsQuery } from "@type/graphql";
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
import getColumns from "./partials/Columns";
import { set } from "lodash";

export type TRequestList = RequestsQuery["getInviteInfo"]["invites"][number];

const InvitedList = ({ params }: PageProps) => {
  const { space } = params;

  const [selected, setSelected] = useState<TSelectedMessage | null>(null);
  const [showMessages, setShowMessages] = useState(false);
  const [showHubMessages, setShowHubMessages] = useState(false);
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
    columns: getColumns(setSelected, setShowMessages, setShowHubMessages),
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

  console.log(setShowHubMessages);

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
          setShowHubMessages(false);
          setSelected(null);
        }}
      >
        <Actionbar
          title="Admin Stream"
          // {...(chatId ? { onBack: () => pathname } : {})}
        />
        <div className={styles.thread}>
          <div className={styles.thread__container}>
            <MessageThread
              adminHub={showHubMessages}
              conversation={selected?.parent?.chatId!}
              defaultSelected={selected || undefined}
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
