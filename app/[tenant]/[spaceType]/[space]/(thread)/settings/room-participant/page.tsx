"use client";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faPlus, faUsersGear } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
import React from "react";
import styles from "./page.module.scss";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Table from "@atomic/molecules/Table/Table.component";
import { useQuery } from "@apollo/client";
import { GET_A_ROOM_PARTICIPANTS } from "@graphql/room.graphql";
import { useRoom } from "context/Room.context";
import { useReactTable } from "@tanstack/react-table";
import { columns } from "@atomic/templates/participants/partials/table/User.table";

const RoomParticipant = ({ params }: PageProps) => {
  const router = useRouter();
  const { slug } = useRoom();

  const { data } = useQuery(GET_A_ROOM_PARTICIPANTS, {
    variables: {
      input: {
        spaceId: params?.space,
        spaceRoomId: slug,
      },
    },
  });
  console.log(data);

  // const table = useReactTable({

  //   data: data?.getSpaceRoomById.members || [],
  //   columns: columns({} as any),
  //    manualPagination: true,
  //    pageCount: -1,
  //    onPaginationChange: setPagination,
  //    enableMultiSort: true,
  //    onSortingChange: setSorting,
  //    getSortedRowModel: getSortedRowModel(),
  //    getCoreRowModel: getCoreRowModel(),
  //    onRowSelectionChange: setRowSelection,
  //   autoResetPageIndex: true,

  //    state: {
  //      pagination: { pageIndex, pageSize },
  //      sorting,
  //      rowSelection,
  //    },
  // });

  return (
    <div>
      <AdminHeader
        // onClose={() => router.push(participants)}
        middleIcon={faUsersGear}
        middleText="Participants"
      />
      <div className={styles.participantContainer}>
        <div className={styles.settings}>
          <div className={styles.settings__header}>
            <div className={styles.settings__headerLeft}>
              <FilterWithInput
              // value={participantSearchInput}
              // onChange={(e) => setParticipantSearchInput(e.target.value)}
              // handleFilterButtonClick={toggleFilterPanel}
              />
            </div>
            <button
              className={styles.settings__button}
              // onClick={() => setInviteModal(true)}
            >
              <Icon icon={faPlus} />
              <p className={styles.settings__button__text}>Add Participant</p>
            </button>
          </div>
        </div>
        {/* 
        <Table
          table={table}
           pagination={true}
           totalCount={filteredEntries?.total}
        /> */}
      </div>
    </div>
  );
};

export default RoomParticipant;
