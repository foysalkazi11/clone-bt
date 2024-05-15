"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { useEffect, useState } from "react";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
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
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useRouter } from "next/navigation";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import { GET_ALL_SPACES_FOR_ADMIN } from "@graphql/space.graphql";
import { columns } from "./partials/table/Space.table";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faGrid2 } from "@fortawesome/pro-solid-svg-icons";

const AdminParticipant = ({ params }: PageProps) => {
  const router = useRouter();
  const [filterInput, setFilterInput] = useState("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [inviteModal, setInviteModal] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const { data } = useQuery(GET_ALL_SPACES_FOR_ADMIN, { variables: { input: { page: pageIndex, limit: pageSize } } });

  const navigation = useNavigation();

  const table = useReactTable({
    data: data?.getAllSpacesForAdmin.spaces ?? [],
    columns: columns,
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    //  onRowSelectionChange: setRowSelection,
    // autoResetPageIndex: true,

    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      //  rowSelection,
    },
  });

  // const { data, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
  //   variables: {
  //     page: pageIndex + 1,
  //     spaceId: "home",
  //   },
  // });

  // useEffect(() => {
  //   fetchMore({
  //     variables: {
  //       page: pageIndex + 1,
  //     },
  //   });
  // }, [fetchMore, pageIndex]);

  const { toSpace } = useNavigation();

  const participants = toSpace({
    spaceType: params?.spaceType,
    space: params?.space,
    page: routes.library.participants,
    //  queryParams: {
    //    space: params?.space,
    //  },
  });

  return (
    <AdminWrapper>
      <AdminHeader onClose={() => router.push(participants)} middleIcon={faGrid2} middleText="Space" />
      <div className={styles.spaceContainer}>
        {/* <div className={styles.close}>
          <Headline
            title="Space"
            icon={faGrid2}
            rightSide={
              <IconButton onClick={() => router.back()} icon={faTimes} size={30} iconSize={20} variant="secondary" />
            }
          />
        </div> */}

        <div className={styles.settings}>
          <div className={styles.settings__header}>
            <div className={styles.settings__headerLeft}>
              <FilterWithInput
                value={filterInput}
                onChange={(e) => setFilterInput(e.target.value)}
                // handleFilterButtonClick={toggleFilterPanel}
              />
            </div>
            <Link
              href={navigation.toSpace({
                page: routes.settings.space.spaces,
                extension: ["create-space"],
              })}
              className={styles.settings__button}
            >
              <Icon icon={faPlus} />
              <p className={styles.settings__button__text}>Add Space</p>
            </Link>
          </div>
          <FilterResultWithMenu filterResults={data?.getAllSpacesForAdmin.total} />

          {/* <div className={styles.settings__header}>
          <Headline title="Space" icon={faGrid2} />
          <Link
            href={navigation.toSpace({
              page: routes.settings.space.spaces,
              extension: ["create-space"],
            })}
            className={styles.settings__button}
            onClick={() => setInviteModal(true)}
          >
            <Icon icon={faPlus} className="mr-10" />
            Add Space
          </Link>
        </div> */}
          {/* <Table
          data={data?.getAllMembersOfASpace.users ?? []}
          columns={[]}
          pageIndex={pageIndex}
          pageSize={pageSize}
          setPagination={setPagination}
        /> */}
          <Table table={table} pagination={true} totalCount={data?.getAllSpacesForAdmin.total} />
        </div>
      </div>
    </AdminWrapper>
  );
};

export default AdminParticipant;
