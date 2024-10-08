"use client";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faPlus, faUsersGear } from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Table from "@atomic/molecules/Table/Table.component";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import useDebounce from "hooks/useDebounce";
import useGetAllSpaceMembers from "hooks/api/useGetAllSpaceMembers";
import { columns } from "./partials/table/User.table";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useRouter } from "next/navigation";
import InviteModal from "@atomic/templates/participants/partials/invite/Invite.component";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const RoomParticipant = ({ params }: PageProps) => {
  const [inviteModal, setInviteModal] = React.useState(false);
  const [participantSearchInput, setParticipantSearchInput] =
    React.useState<string>("");
  const debounceValue = useDebounce(participantSearchInput, 300);
  const router = useRouter();

  const { data, loading, onFetchMore, pagination } =
    useGetAllSpaceMembers(debounceValue);

  const { toSpace } = useNavigation();

  const participants = toSpace(
    {
      spaceType: params?.spaceType as string,
      space: params?.space as string,
      page: routes.library.participants,
    },
    true,
  );

  const table = useReactTable({
    //@ts-ignore
    data: data?.getAllMembersOfASpace?.users || [],
    // @ts-ignore
    columns: columns,
    manualPagination: true,
    pageCount: -1,
    // @ts-ignore
    onPaginationChange: (value) => {
      console.log(value);
      onFetchMore();
    },
    //  enableMultiSort: true,
    //  onSortingChange: setSorting,
    //  getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    //  onRowSelectionChange: setRowSelection,
    // autoResetPageIndex: true,

    state: {
      pagination,
      //  sorting,
      //  rowSelection,
    },
  });

  return (
    <SettingPageWrapper
      headerProps={{ onClose: () => router.push(participants) }}
    >
      {/* <AdminHeader
        onClose={() => router.push(participants)}
        middleIcon={faUsersGear}
        middleText="Participants"
      /> */}
      <div className={styles.participantContainer}>
        <InviteModal
          spaceSlug={params?.space}
          show={inviteModal}
          onHide={() => setInviteModal(false)}
        />
        <div className={styles.settings}>
          <div className={styles.settings__header}>
            <div className={styles.settings__headerLeft}>
              <FilterWithInput
                value={participantSearchInput}
                onChange={(e) => setParticipantSearchInput(e.target.value)}
                // handleFilterButtonClick={toggleFilterPanel}
              />
            </div>
            <button
              className={styles.settings__button}
              onClick={() => setInviteModal(true)}
            >
              <Icon icon={faPlus} />
              <p className={styles.settings__button__text}>Add Participant</p>
            </button>
          </div>
        </div>
        <FilterResultWithMenu
          filterResults={data?.getAllMembersOfASpace.total}
        />

        <Table
          table={table}
          pagination={true}
          totalCount={data?.getAllMembersOfASpace.total}
        />
      </div>
    </SettingPageWrapper>
  );
};

export default RoomParticipant;
