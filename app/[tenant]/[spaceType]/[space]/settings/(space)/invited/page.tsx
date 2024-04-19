"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Headline from "@atomic/molecules/Headline/Headline.component";
import Table from "@atomic/molecules/Table/Table.component";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import {
  faTimes,
  faUserGear,
  faPlus,
  faClose,
  faCommentSlash,
  faArrowDownUpAcrossLine,
  faEllipsisVertical,
  faArrowLeftLong,
} from "@fortawesome/pro-light-svg-icons";
import React, { useEffect } from "react";

import styles from "./page.module.scss";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { columns } from "./partials/table/User.table";
import { useLazyQuery } from "@apollo/client";
import { GET_SPACE_INVITE_INFO, GET_TENANT_INVITE_INFO } from "@graphql/invited.graphql";
import { FilterInviteInput } from "@type/graphql";
import { useRouter } from "next/navigation";

export type TInviteUser = {
  _id?: string | null | undefined;
  email?: string | null | undefined;
  firstName?: string | null | undefined;
  lastName?: string | null | undefined;
  status?: string | null | undefined;
  displayName?: string | null | undefined;
  role?: string | null | undefined;
  image?: string | null | undefined;
  createdAt?: string;
};

const InvitedList = ({ params, searchParams }: PageProps) => {
  const [searchInput, setSearchInput] = React.useState<string>("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState({});
  const [{ pageIndex, pageSize }, setPagination] = React.useState<PaginationState>({
    pageIndex: 1,
    pageSize: 12,
  });

  const spaceId = searchParams?.space;
  const tenantId = params?.tenant;
  const [getTenantInviteInfo, { data: tenantInviteInfoData }] = useLazyQuery(GET_TENANT_INVITE_INFO);
  const [getSpaceInviteInfo, { data: spaceInviteInfoData }] = useLazyQuery(GET_SPACE_INVITE_INFO);
  const router = useRouter();

  // filtered User
  const filteredEntries = React.useMemo(() => {
    let data: { total: number; user: TInviteUser[] | undefined } = {
      total: 0,
      user: [],
    };
    if (spaceId) {
      const result = spaceInviteInfoData?.getSpaceInviteInfo;
      const user: TInviteUser[] | undefined = result?.spaceInvites.map(({ _id, role, status, userId, createdAt }) => ({
        _id,
        role,
        status,
        firstName: userId?.firstName,
        lastName: userId?.lastName,
        email: userId?.email,
        image: userId?.image,
        displayName: userId?.displayName,
        createdAt,
      }));
      return (data = { ...data, total: result?.total || 0, user });
    }
    const result = tenantInviteInfoData?.getTenantInviteInfo;
    const user: TInviteUser[] | undefined = result?.tenantInvites.map(
      ({ _id, email, firstName, lastName, status, role, displayName, createdBy, createdAt }) => ({
        _id,
        email,
        firstName,
        lastName,
        status,
        role,
        displayName,
        image: createdBy?.image,
        createdAt,
      }),
    );
    return (data = { ...data, total: result?.total || 0, user });
  }, [spaceId, spaceInviteInfoData?.getSpaceInviteInfo, tenantInviteInfoData?.getTenantInviteInfo]);

  useEffect(() => {
    let filterInvite: FilterInviteInput = {};

    if (spaceId) {
      let variables = {
        input: {
          limit: pageSize,
          page: pageIndex,
          spaceId: spaceId,
          filterInvite,
        },
      };
      getSpaceInviteInfo({ variables });
      return;
    }
    let variables = {
      input: {
        limit: pageSize,
        page: pageIndex,
        filterInvite,
      },
    };
    getTenantInviteInfo({ variables });
  }, [getSpaceInviteInfo, getTenantInviteInfo, pageIndex, pageSize, spaceId]);

  // table settings
  const table = useReactTable({
    data: filteredEntries.user || [],
    columns: columns,
    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      rowSelection,
    },
    manualPagination: true,
    pageCount: 5,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
  });

  let participantsRoute = "participants";
  if (spaceId) {
    participantsRoute = participantsRoute + `?space=${spaceId}`;
  }
  return (
    <AdminWrapper padding="2rem 24rem 2rem 6rem">
      {/* <InviteModal spaceSlug={spaceSlug} show={inviteModal} onHide={() => setInviteModal(false)} /> */}
      <div className={styles.close}>
        <IconButton onClick={() => router.back()} icon={faTimes} size={30} iconSize={20} variant="secondary" />
      </div>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <div className={styles.settings__headerLeft}>
            <Headline title="Send Invites" icon={faUserGear} />

            <FilterWithInput
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              // handleFilterButtonClick={toggleFilterPanel}
            />
          </div>
          <button className={styles.settings__button} onClick={() => router.push(participantsRoute)}>
            <Icon icon={faArrowLeftLong} className="mr-10" />
            Participants
          </button>
        </div>
        <FilterResultWithMenu
          filterResults={filteredEntries?.total}
          // tags={{
          //   criteria: allTags,
          //   removeHandler: removeTag,
          // }}
          // handleOpenCollectionForm={toggleCollectionPanel}
          // isSelectedEntry={selectedEntry?.length ? true : false}
        />

        <Table table={table} />
      </div>
    </AdminWrapper>
  );
};

export default InvitedList;
