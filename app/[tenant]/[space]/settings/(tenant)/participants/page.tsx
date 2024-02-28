"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { useEffect, useState } from "react";
import { columns } from "./partials/table/User.table";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useQuery } from "@apollo/client";
import { GET_ALL_MEMBERS, GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import Headline from "@atomic/molecules/Headline/Headline.component";
import { faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import Switchmenu from "@atomic/molecules/Switchmenu/Switchmenu.component";
import {
  PaginationState,
  SortingState,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import InviteModal from "./partials/invite/Invite.component";

const AdminParticipant = () => {
  const [inviteModal, setInviteModal] = useState(false);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });

  const { data, fetchMore } = useQuery(GET_ALL_MEMBERS, {
    variables: {
      input: { page: pageIndex + 1, spaceId: "home" },
    },
  });

  useEffect(() => {
    fetchMore({
      variables: {
        page: pageIndex + 1,
      },
    });
  }, [fetchMore, pageIndex]);

  const table = useReactTable({
    data: data?.getAllUsers.users ?? [],
    columns: columns,
    state: {
      pagination: { pageIndex, pageSize },
      sorting,
    },
    manualPagination: true,
    pageCount: 5,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <AdminWrapper padding="2rem 24rem 2rem 6rem">
      <InviteModal show={inviteModal} onHide={() => setInviteModal(false)} />
      <div className={styles.close}>
        <IconButton icon={faTimes} size={30} iconSize={20} variant="secondary" />
      </div>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <Headline title="Users" icon={faUserGear} />
          <button className={styles.settings__button} onClick={() => setInviteModal(true)}>
            <Icon icon={faPlus} className="mr-10" />
            Add Member
          </button>
        </div>
        <div className="flex jc-center mb-30">
          <Switchmenu />
        </div>
        <Table table={table} />
      </div>
    </AdminWrapper>
  );
};

export default AdminParticipant;
