/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import { faCommentLines } from "@fortawesome/pro-light-svg-icons";
import React, { useEffect, useState } from "react";

import styles from "./page.module.scss";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useLazyQuery, useQuery } from "@apollo/client";
import { AdminMessageFilter, RequestsQuery } from "@type/graphql";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { faUsers } from "@fortawesome/pro-regular-svg-icons";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { GET_REQUESTING_PARTICIPANTS } from "@graphql/participant.graphql";
import { GET_ADMIN_ID } from "@graphql/component/Authorization.graphql";
import ToggleMenu from "../partials/ToggleMenu";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import useFilterCriteria from "./hooks/useFilterCriteria";
import useFilter from "./hooks/useFilter";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import arrangeUserInput from "./utils/arrangeUserInput";
import useDebounce from "hooks/useDebounce";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import getColumns from "./partials/Columns";
import Conversation from "./partials/Conversation";

export type TRequestList = RequestsQuery["getInviteInfo"]["invites"][number];

const InvitedList = ({ params }: PageProps) => {
  const { space } = params;

  const [selected, setSelected] = useState<TSelectedMessage | null>(null);
  const [showMessages, setShowMessages] = useState(false);
  const [showHubMessages, setShowHubMessages] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const debounceValue = useDebounce(searchInput, 1000);

  const [sorting, setSorting] = useState<SortingState>([
    {
      id: "createdAt",
      desc: true,
    },
  ]);
  const [rowSelection, setRowSelection] = useState({});
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });

  console.log(sorting);
  const [filter, setFilter] = useState<AdminMessageFilter>({});
  const [invites, setInvites] = useState<string[]>([]);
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
    if (!isOpenFilterPanel) {
      onHubStream();
    }
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  const onHubStream = () => {
    const selected = Object.keys(rowSelection);
    if (selected.length > 0) {
      setInvites(selected);
    } else {
      setInvites([]);
    }
  };

  const table = useReactTable({
    data: requests,
    columns: getColumns(
      setSelected,
      setShowMessages,
      setShowHubMessages,
      setInvites,
      onHubStream,
    ),
    getRowId: (row) => row.id!,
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
          if (!showMessages) onHubStream();
        }}
      >
        <Actionbar title="Admin Stream" />
        <Conversation invites={invites} filter={filter} />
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
