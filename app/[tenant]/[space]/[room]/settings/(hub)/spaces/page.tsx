"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { Fragment, use, useCallback, useEffect, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import { useLazyQuery, useQuery } from "@apollo/client";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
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
import { faFilter, faGrid2 } from "@fortawesome/pro-light-svg-icons";
import useDebounce from "hooks/useDebounce";
import { useIsMounted } from "hooks/interface/useIsMounted";
import { GetSpaceInput } from "@type/graphql";
import notification from "library/notification";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import useFilter from "./partials/useFilter";

const AdminParticipant = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const router = useRouter();
  const [filterInput, setFilterInput] = useState("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [inviteModal, setInviteModal] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const debounceValue = useDebounce(filterInput, 300);
  const isMount = useIsMounted();
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const {
    addTag,
    removeTag,
    isTagExist,
    allTags,
    setTags,
    handleArrangeUserFilterInput,
  } = useFilter();
  const [getAllSpacesForAdmin, { data, refetch }] = useLazyQuery(
    GET_ALL_SPACES_FOR_ADMIN,
    // {
    //   variables: { input: { page: pageIndex, limit: pageSize } },

    // },
  );

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  const handleGetAllSpacesForAdmin = useCallback(
    async (input: GetSpaceInput) => {
      try {
        await getAllSpacesForAdmin({ variables: { input } });
      } catch (error: any) {
        notification("error", error.message || "Failed to get all spaces");
      }
    },
    [getAllSpacesForAdmin],
  );

  const navigation = useNavigation();

  const table = useReactTable({
    data: data?.getAllSpacesForAdmin.spaces ?? [],
    columns: columns({ pageIndex, pageSize }),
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

  const filterCriteriaForGetSpaces = React.useMemo(() => {
    return {
      ...handleArrangeUserFilterInput("", allTags),
      page: pageIndex,
      limit: pageSize,
    };
  }, [allTags, pageIndex, pageSize, handleArrangeUserFilterInput]);

  useEffect(() => {
    handleGetAllSpacesForAdmin({ ...filterCriteriaForGetSpaces });
  }, [filterCriteriaForGetSpaces, handleGetAllSpacesForAdmin]);

  useEffect(() => {
    if (isMount) {
      addTag({ filterCriteria: "Search Text", value: debounceValue });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  return (
    <SettingPageWrapper
      headerProps={{ onClose: () => router.push(participants) }}
    >
      {/* <AdminHeader
        onClose={() => router.push(participants)}
        middleIcon={faGrid2}
        middleText="Space"
      /> */}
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
                handleResetInput={() => setFilterInput("")}
                handleFilterButtonClick={toggleFilterPanel}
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
          <FilterResultWithMenu
            filterResults={data?.getAllSpacesForAdmin.total}
            tags={{
              criteria: allTags,
              removeHandler: removeTag,
            }}
          />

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
            <Icon icon={faPlus} className="mr-2" />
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
          <Table
            table={table}
            pagination={true}
            totalCount={data?.getAllSpacesForAdmin.total}
          />
        </div>
      </div>

      <AbsolutePanelPanel
        open={isOpenFilterPanel}
        onToggle={toggleFilterPanel}
        onOpen={() => setIsOpenFilterPanel(true)}
        direction="right"
        always={false}
        icon={faFilter}
      >
        <FilteringOptions
          onClose={() => setIsOpenFilterPanel(false)}
          isTagExist={isTagExist}
          addTag={addTag}
          filterCriteriaOption={filterCriteria}
        />
      </AbsolutePanelPanel>
    </SettingPageWrapper>
  );
};

export default AdminParticipant;

// filter criteria options

let filterCriteria = [
  {
    filterCriteria: "Space",
    options: ["Work", "Provider", "Community", "Event"],
  },
  {
    filterCriteria: "Join Date",
    options: ["After", "At", "Before", "Between"],
  },
];
