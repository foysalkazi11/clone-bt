/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import { faCommentLines } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useEffect, useState } from "react";

import styles from "./index.module.scss";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useLazyQuery } from "@apollo/client";
import {
  AdminMessageFilter,
  BlogForApprovalQuery,
  RequestsQuery,
} from "@type/graphql";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { GET_REQUESTING_PARTICIPANTS } from "@graphql/participant.graphql";
import FilteringOptions, {
  TFilterCriteriaOption,
} from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import useFilter from "./hooks/useFilter";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import arrangeUserInput from "./utils/arrangeUserInput";
import useDebounce from "hooks/useDebounce";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import getColumns from "./partials/Columns";
import Conversation from "./partials/Conversation";
import { useParams } from "next/navigation";
import { GET_ALL_BLOGS_FOR_APPROVAL } from "@graphql/blog.graphql";

export type TRequestList =
  BlogForApprovalQuery["getAllSubmittedBlogsToHub"]["blogs"][number];

const InvitedList = () => {
  const params = useParams<Params>();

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

  const [getRequests, { data }] = useLazyQuery(GET_ALL_BLOGS_FOR_APPROVAL);

  useEffect(() => {
    const filters = arrangeUserInput(allTags);
    getRequests({
      variables: {
        input: {
          limit: pageSize,
          page: pageIndex,
          spaceId: params?.space,
        },
      },
    });
  }, [allTags, getRequests, pageIndex, pageSize, params]);

  useEffect(() => {
    addTag({ filterCriteria: "Search Text", value: debounceValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  const requests: TRequestList[] = data?.getAllSubmittedBlogsToHub.blogs || [];
  const total = data?.getAllSubmittedBlogsToHub.total || 0;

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
    getRowId: (row) => row._id!,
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
    <Fragment>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <div className={styles.settings__headerLeft}>
            <FilterWithInput
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              handleFilterButtonClick={toggleFilterPanel}
              handleResetInput={() => setSearchInput("")}
            />
          </div>
        </div>
        <FilterResultWithMenu
          filterResults={data?.getAllSubmittedBlogsToHub.total!}
          tags={{
            criteria: allTags,
            removeHandler: removeTag,
          }}
        />
        <Table table={table} pagination={total > pageSize} totalCount={total} />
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
          spaceSlug={params.space}
          filterCriteriaOption={criterias}
        />
      </Panel>
    </Fragment>
  );
};

export default InvitedList;

const criterias: TFilterCriteriaOption[] = [
  {
    filterCriteria: "Type",
    options: ["Request", "Invite"],
  },
  {
    filterCriteria: "Creation Date",
    options: ["After", "At", "Before", "Between"],
    type: "Date",
  },
  {
    filterCriteria: "Last Activity Date",
    options: ["After", "At", "Before", "Between"],
    type: "Date",
  },
  {
    filterCriteria: "Status",
    options: ["Pending", "Accepted", "Declined"],
  },
];
