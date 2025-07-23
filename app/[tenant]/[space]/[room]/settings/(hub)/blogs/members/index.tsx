"use client";
import Table from "@atomic/molecules/Table/Table.component";
import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { columns } from "./partials/table/User.table";
import { useLazyQuery } from "@apollo/client";
import {
  faClose,
  faEllipsisVertical,
  faFilter,
  faPaperPlane,
  faTags,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import styles from "./index.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import {
  PaginationState,
  SortingState,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import Collections from "@atomic/molecules/Collections/Collections.component";
import { VIEW_ITEMS_IN_A_USER_GROUP } from "@graphql/collection.graphql";
import {
  Exact,
  GetRoleListQuery,
  InviteType,
  RoleType,
  UserFilterInput,
} from "@type/graphql";
import notification from "library/notification";
import { FILTER_USER } from "@graphql/tenant.graphql";
import useDebounce from "hooks/useDebounce";
import { useParams, useRouter } from "next/navigation";
import Menu from "@atomic/ui/button/menu/Menu.component";
import routes from "routes";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import useRemoveUser from "./partials/useReomveUser";
import { faThinTagCirclePlus } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useFilter from "./partials/useFilter";
import InvitePanel from "app/[tenant]/[space]/[room]/settings/participants/members/partials/invite/InvitePanel";
import {
  ROOM_USER_TYPE,
  SPACE_USER_TYPE,
  TENANT_USER_TYPE,
  UserType,
} from "data/users";
import useGetUserRole from "hooks/api/user/useGetUserRole";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

type TCollectionData = {
  items?: string[];
  liveFilters?: boolean;
  dynamicFilter?: {
    dynamicFilterClient: string;
    dynamicFilterServer: string;
  };
  slug?: string;
};

type TShowCollectionData = (data: TCollectionData) => void;

type TFilterCriteriaOption = {
  filterCriteria: string;
  options: string[];
};
type ParticipantsProps = {
  spaceSlug: string;
  moreMenu?: React.ReactNode;
};

const Participants = ({ moreMenu = "" }: ParticipantsProps) => {
  const params = useParams<Params>();
  const spaceSlug = params.space === "home" ? "" : params.space;

  const [showInvitePanel, setShowInvitePanel] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [participantSearchInput, setParticipantSearchInput] =
    useState<string>("");
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] =
    useState<boolean>(false);

  const {
    addTag,
    removeTag,
    isTagExist,
    allTags,
    setTags,
    handleArrangeUserFilterInput,
  } = useFilter();
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const [rowSelection, setRowSelection] = useState({});
  const [singleCollectionItems, setSingleCollectionItems] = useState<string[]>(
    [],
  );
  const [isShowSingleCollectionData, setIsShowSingleCollectionData] =
    useState(false);
  const [singleCollectionData, setSingleCollectionData] =
    useState<TCollectionData>({});
  const debounceValue = useDebounce(participantSearchInput, 300);
  const router = useRouter();
  const { toSpace } = useNavigation();
  // const spaceSlug = searchParams?.space || "";
  const tenant = params?.tenant;
  const spaceId = params?.space !== "home" ? params?.space : "";
  const roomId = params?.room !== "room" ? params?.room : "";
  const { data: userRoleData } = useGetUserRole(true);

  // const { data, fetchMore } = useQuery(GET_ALL_MEMBERS, {
  //   variables: {
  //     input: { page: pageIndex + 1, spaceId: "home" },
  //   },
  // });

  const [filterUserFormTenant, { data, loading, error }] =
    useLazyQuery(FILTER_USER);
  const [viewItemsInAUserGroup, { data: singleGroupData }] = useLazyQuery(
    VIEW_ITEMS_IN_A_USER_GROUP,
  );

  const handleRemoveUser = useRemoveUser();

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };

  // unSelect rows
  const handleUnselectAllRows = () => {
    setRowSelection({});
  };

  // handle remove single collection data
  const handleNotShowSingleCollectionData = () => {
    setIsShowSingleCollectionData(false);
    setSingleCollectionData({});
    setSingleCollectionItems([]);
    setTags([]);
    setRowSelection({});
  };

  // select all rows programmatically

  const selectAllRowsProgrammatically = (items: any[]) => {
    let selectedRows = {};
    items?.forEach((_, index) => {
      selectedRows = { ...selectedRows, [index]: true };
    });
    return selectedRows;
  };

  // update collection items
  const updateSingleCollectionItems: TShowCollectionData = async (data) => {
    const { items, liveFilters, dynamicFilter } = data;
    setIsShowSingleCollectionData(true);
    setSingleCollectionData(data);
    if (liveFilters) {
      const parseClientFilters = JSON.parse(
        (dynamicFilter?.dynamicFilterClient || "") as string,
      );
      setSingleCollectionItems([]);
      setTags(Array.isArray(parseClientFilters) ? parseClientFilters : []);
    } else {
      await handleViewItemsInGroup(data?.slug || "");
      setSingleCollectionItems(items || []);
      setTags([]);
    }
  };

  //filter tenant user by filter options
  const filterTenantUserByOptions = useCallback(
    async (
      variables?:
        | Exact<{
            input: UserFilterInput;
          }>
        | undefined,
    ) => {
      try {
        await filterUserFormTenant({ variables });
      } catch (error: any) {
        notification("error", error?.message || "Failed to filter");
      }
    },
    [filterUserFormTenant],
  );

  // handle to view items in group

  const handleViewItemsInGroup = async (slug: string) => {
    try {
      await viewItemsInAUserGroup({
        variables: { input: { limit: 10, page: 1, slug } },
      });
    } catch (error) {
      console.log(error);
    }
  };

  // filtered User
  const filteredEntries = useMemo(() => {
    if (singleCollectionItems.length) {
      // const users = data?.filterUser.users.filter((user) => singleCollectionItems.includes(user._id)) || [];
      // return { ...data?.filterUser, users, total: users?.length || 0 };
      return singleGroupData?.viewItemsInAUserGroup;
    }
    return data?.filterUser;
  }, [
    data?.filterUser,
    singleCollectionItems.length,
    singleGroupData?.viewItemsInAUserGroup,
  ]);

  // selected user
  const [selectedEntry, unSelectedEntry] = useMemo(() => {
    // Get keys from myObj
    const keysToSelect = Object.keys(rowSelection);
    // Filter myArr based on keys from myObj
    const selected = filteredEntries?.users.filter((item, index) =>
      keysToSelect.includes(index.toString()),
    );
    // Filter out unselected entries
    const unSelected = filteredEntries?.users.filter(
      (item, index) => !keysToSelect.includes(index.toString()),
    );
    return [selected, unSelected];
  }, [filteredEntries?.users, rowSelection]);

  // useEffect(() => {
  //   fetchMore({
  //     variables: {
  //       page: pageIndex + 1,
  //     },
  //   });
  // }, [fetchMore, pageIndex]);

  const filterInput = useMemo(() => {
    return {
      ...handleArrangeUserFilterInput(spaceSlug, allTags),
      individualRoom: roomId,
      page: pageIndex,
      limit: pageSize,
    };
  }, [
    handleArrangeUserFilterInput,
    spaceSlug,
    allTags,
    roomId,
    pageIndex,
    pageSize,
  ]);

  const table = useReactTable({
    data: filteredEntries?.users ?? [],
    columns: columns(filterInput),
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    // autoResetPageIndex: true,

    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      rowSelection,
    },
  });

  useEffect(() => {
    filterTenantUserByOptions({
      input: filterInput,
    });
  }, [filterTenantUserByOptions, filterInput]);

  // filter criteria options
  const participantFilterCriteria: TFilterCriteriaOption[] = useMemo(() => {
    let filterCriteria = [
      {
        filterCriteria: "Participant Type",
        options: [...(userRoleData?.getRoleList || [])]?.map((role) =>
          role === RoleType.GuestUser
            ? "GuestUser"
            : capitalizeFirstLetter(role.toLowerCase()),
        ),
      },
      {
        filterCriteria: "Space",
        options: ["Work", "Provider", "Community", "Event"],
      },
      {
        filterCriteria: "Membership",
        options: [],
      },
      {
        filterCriteria: "Join Date",
        options: ["After", "At", "Before", "Between"],
      },
    ];

    if (spaceSlug) {
      filterCriteria.splice(1, 1); // Remove 'Space' option if spaceSlug  provided
    }

    return filterCriteria;
  }, [spaceSlug, userRoleData?.getRoleList]);

  useEffect(() => {
    addTag({ filterCriteria: "Search Text", value: debounceValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  useEffect(() => {
    if (isShowSingleCollectionData) {
      setRowSelection(
        selectAllRowsProgrammatically(filteredEntries?.users || []),
      );
    }
  }, [filteredEntries, isShowSingleCollectionData]);

  let inviteListRoute = toSpace({
    page: routes.settings.space.invited,
  });
  // if (params?.space !== "home") {
  //   inviteListRoute = inviteListRoute + `?space=${params.space}`;
  // }
  // console.log(showInvitePanel);

  const isMd = useMediaQuery("md");
  return (
    <Fragment>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <div className={styles.settings__headerLeft}>
            <FilterWithInput
              value={participantSearchInput}
              onChange={(e) => setParticipantSearchInput(e.target.value)}
              handleFilterButtonClick={toggleFilterPanel}
              handleResetInput={() => setParticipantSearchInput("")}
            />
          </div>
          <button
            className={styles.settings__button}
            onClick={() => setShowInvitePanel(true)}
          >
            <Icon icon={faPlus} />
            <p className={styles.settings__button__text}>Add Participant</p>
          </button>
        </div>
        <FilterResultWithMenu
          filterResults={filteredEntries?.total}
          tags={{
            criteria: allTags,
            removeHandler: removeTag,
          }}
          rightSideMenu={
            <>
              {moreMenu}

              <IconButton
                onClick={toggleCollectionPanel}
                icon={selectedEntry?.length ? faThinTagCirclePlus : faTags}
                variant="fade"
                iconColor="primary"
                size={36}
                iconSize={selectedEntry?.length ? 20 : 16}
              />

              {isShowSingleCollectionData && (
                <IconButton
                  onClick={handleNotShowSingleCollectionData}
                  icon={faClose}
                  variant="fade"
                  size={36}
                  iconSize={16}
                />
              )}

              <Menu
                items={[
                  {
                    icon: faPaperPlane,
                    title: "View Invite",
                    handler: () => {
                      router.push(inviteListRoute);
                    },
                  },
                  {
                    icon: faTrash,
                    title: "Remove",
                    handler: () => {
                      handleRemoveUser(
                        {
                          userIds: selectedEntry?.map((item) => item._id) || [],
                          space: (spaceId as string) || "",
                          room: (roomId as string) || "",
                        },
                        handleUnselectAllRows,
                      );
                    },
                  },
                ]}
              >
                <IconButton
                  icon={faEllipsisVertical}
                  variant="fade"
                  size={36}
                  iconSize={16}
                />
              </Menu>
            </>
          }
        />

        <Table
          table={table}
          pagination={true}
          totalCount={filteredEntries?.total}
        />
      </div>
      <InvitePanel
        showState={[showInvitePanel, setShowInvitePanel]}
        {...getInvitePanelInfo(
          params,
          userRoleData?.getRoleList || ([] as RoleType[]),
        )}
      />
      <AbsolutePanelPanel
        open={isOpenFilterPanel}
        onToggle={toggleFilterPanel}
        onOpen={() => setIsOpenFilterPanel(true)}
        direction="right"
        always={isMd ? false : true}
        icon={faFilter}
      >
        <FilteringOptions
          onClose={() => setIsOpenFilterPanel(false)}
          isTagExist={isTagExist}
          addTag={addTag}
          spaceSlug={spaceSlug}
          filterCriteriaOption={participantFilterCriteria}
        />
      </AbsolutePanelPanel>
      <AbsolutePanelPanel
        open={isOpenCollectionPanel}
        onToggle={toggleCollectionPanel}
        onOpen={() => setIsOpenCollectionPanel(true)}
        direction="right"
        always={false}
        icon={faTags}
      >
        <Collections
          tenantId={tenant as string}
          spaceId={spaceSlug}
          isOpenCollectionPanel={isOpenCollectionPanel}
          onClosePanel={toggleCollectionPanel}
          selectedEntry={selectedEntry}
          unSelectedEntry={unSelectedEntry}
          updateSingleCollectionItems={updateSingleCollectionItems}
          dynamicFilterClient={allTags?.length ? JSON.stringify(allTags) : "{}"}
          dynamicFilterServer={filteredEntries?.dynamicFilterServer || "{}"}
          showCollectionCheckbox={
            (selectedEntry?.length || [].length) > 0 &&
            !isShowSingleCollectionData
          }
          activeCollectionSlug={singleCollectionData.slug || ""}
        />
      </AbsolutePanelPanel>
    </Fragment>
  );
};

function getInvitePanelInfo(
  params: Params,
  userRole: RoleType[],
): {
  emailOnly: boolean;
  usersOnly: boolean;
  inviteType: InviteType;
  roles: UserType[];
} {
  const { space, room } = params;
  const roles = userRole
    ?.filter((role) => role !== RoleType.All)
    .map((role) => ({
      id:
        role === RoleType.GuestUser
          ? "Guest User"
          : capitalizeFirstLetter(role.toLowerCase()),
      value: role,
    }));

  if (space === "home") {
    return {
      emailOnly: true,
      usersOnly: true,
      inviteType: InviteType.Tenant,
      roles,
    };
  } else if (space !== "home" && room === "room") {
    return {
      emailOnly: false,
      usersOnly: false,
      inviteType: InviteType.Space,
      roles,
    };
  } else {
    return {
      emailOnly: false,
      usersOnly: false,
      inviteType: InviteType.Room,
      roles,
    };
  }
}

const InvitePanelMeta = {
  tenant: {
    type: InviteType.Space,
    roles: TENANT_USER_TYPE,
  },
};

export default Participants;
