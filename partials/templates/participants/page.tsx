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
import { useLazyQuery, useMutation } from "@apollo/client";
import {
  faClose,
  faEllipsisVertical,
  faFilter,
  faPaperPlane,
  faTags,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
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
import InviteModal from "./partials/invite/Invite.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import Collections from "@atomic/molecules/Collections/Collections.component";
import { VIEW_ITEMS_IN_A_USER_GROUP } from "@graphql/collection.graphql";
import {
  Exact,
  JoinDateFilterObject,
  RoleType,
  SpaceType,
  UserFilterInput,
} from "@type/graphql";
import notification from "@atomic/atoms/Notification.component";
import { FILTER_USER } from "@graphql/tenant.graphql";
import useDebounce from "hooks/useDebounce";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Menu from "@atomic/atoms/Menu/Menu.component";
import routes from "routes";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import useNavigation from "hooks/useNavigation";
import { faUsersGear } from "@fortawesome/pro-solid-svg-icons";
import { REMOVE_USERS } from "@graphql/user.graphql";
import useRemoveUser from "./partials/useReomveUser";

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

const Participants = ({ spaceSlug = "", moreMenu = "" }: ParticipantsProps) => {
  const params = useParams();
  const searchParams = useSearchParams();
  const [inviteModal, setInviteModal] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [participantSearchInput, setParticipantSearchInput] =
    useState<string>("");
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] =
    useState<boolean>(false);
  const [allTags, setTags] = useState<TUserFilterCriteria[]>([]);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  const [rowSelection, setRowSelection] = React.useState({});
  const [singleCollectionItems, setSingleCollectionItems] = React.useState<
    string[]
  >([]);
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
  const roomId = params?.space !== "room" ? params?.room : "";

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

  // check if tag exist
  const isTagExist = (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ): boolean => {
    return allTags.some(
      (tag) =>
        tag.filterCriteria === filterCriteria &&
        JSON.stringify(tag.value) === JSON.stringify(value),
    );
  };

  // add tag
  const addTag = (newTag: TUserFilterCriteria) => {
    switch (newTag.filterCriteria) {
      case "Join Date":
        const isExist = allTags.some(
          (tag) => tag.filterCriteria === newTag.filterCriteria,
        );
        isExist
          ? setTags(
              allTags.map((tag) =>
                tag.filterCriteria === "Join Date" ? newTag : tag,
              ),
            )
          : setTags([...allTags, newTag]);
        break;
      case "Search Text":
        const isExistSearchText = allTags.some(
          (tag) => tag.filterCriteria === newTag.filterCriteria,
        );
        if (isExistSearchText && newTag?.value)
          setTags((prev) =>
            prev.map((tag) =>
              tag.filterCriteria === "Search Text" ? newTag : tag,
            ),
          );
        if (isExistSearchText && !newTag?.value)
          setTags((prev) =>
            prev.filter((tag) => tag.filterCriteria !== "Search Text"),
          );
        if (!isExistSearchText && newTag?.value)
          setTags((prev) => [...prev, newTag]);
        break;

      default:
        if (!isTagExist(newTag.filterCriteria, newTag.value)) {
          setTags([...allTags, newTag]);
        }
        break;
    }
  };

  // remove tag
  const removeTag = (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => {
    const filteredTags = allTags.filter(
      (tag) =>
        tag.filterCriteria !== filterCriteria ||
        JSON.stringify(tag.value) !== JSON.stringify(value),
    );
    setTags(filteredTags);
  };

  // useEffect(() => {
  //   fetchMore({
  //     variables: {
  //       page: pageIndex + 1,
  //     },
  //   });
  // }, [fetchMore, pageIndex]);

  // arrange user filter inputs
  const handleArrangeUserFilterInput = (
    spaceSlug: string = "",
    allTags: TUserFilterCriteria[] = [],
  ) => {
    const userFilterInput: UserFilterInput = {};
    if (spaceSlug) {
      userFilterInput.individualSpace = spaceSlug;
    }

    allTags.forEach((tag) => {
      if (tag.filterCriteria === "Participant Type") {
        if (userFilterInput?.participantsTypes?.length) {
          userFilterInput.participantsTypes.push(
            RoleType[tag.value as keyof typeof RoleType],
          );
        } else {
          userFilterInput.participantsTypes = [
            RoleType[tag.value as keyof typeof RoleType],
          ];
        }
      }

      if (tag.filterCriteria === "Space") {
        if (userFilterInput?.spaceTypes?.length) {
          userFilterInput.spaceTypes.push(
            SpaceType[tag.value as keyof typeof SpaceType],
          );
        } else {
          userFilterInput.spaceTypes = [
            SpaceType[tag.value as keyof typeof SpaceType],
          ];
        }
      }

      if (tag.filterCriteria === "Join Date") {
        userFilterInput.joinDate = tag.value as JoinDateFilterObject;
      }

      if (tag.filterCriteria === "Search Text") {
        userFilterInput.searchText = tag.value as string;
      }
    });
    return userFilterInput;
  };

  const filterInput = useMemo(() => {
    return {
      ...handleArrangeUserFilterInput(spaceSlug, allTags),
      page: pageIndex,
      limit: pageSize,
    };
  }, [allTags, spaceSlug, pageIndex, pageSize]);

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
        options: spaceSlug
          ? ["Member", "User", "Guest", "Moderator", "Facilitator", "All"]
          : ["Member", "Owner", "User", "Admin", "Organizer", "All"],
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
  }, [spaceSlug]);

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

  const participants = toSpace({
    spaceType: params?.spaceType as string,
    space: params?.space as string,
    page: routes.library.participants,
  });

  const isMd = useMediaQuery("md");

  return (
    <Fragment>
      <AdminHeader
        onClose={() => router.push(participants)}
        middleIcon={faUsersGear}
        middleText="Participants"
      />
      <div className={styles.participantContainer}>
        <InviteModal
          spaceSlug={spaceSlug}
          show={inviteModal}
          onHide={() => setInviteModal(false)}
        />
        {/* <div className={styles.close}>
            <Headline
              title="Participants"
              icon={faUserGear}
              rightSide={
                <IconButton onClick={() => router.back()} icon={faTimes} size={30} iconSize={20} variant="secondary" />
              }
            />
          </div> */}
        <div className={styles.settings}>
          <div className={styles.settings__header}>
            <div className={styles.settings__headerLeft}>
              <FilterWithInput
                value={participantSearchInput}
                onChange={(e) => setParticipantSearchInput(e.target.value)}
                handleFilterButtonClick={toggleFilterPanel}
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
          <FilterResultWithMenu
            filterResults={filteredEntries?.total}
            tags={{
              criteria: allTags,
              removeHandler: removeTag,
            }}
            rightSideMenu={
              <>
                {moreMenu}
                {selectedEntry?.length ? (
                  <IconButton
                    onClick={toggleCollectionPanel}
                    variant="fade"
                    iconColor="primary"
                    size={36}
                    iconSize={16}
                  >
                    <img src={"/icons/tagPlus.svg"} alt="" />
                  </IconButton>
                ) : (
                  <IconButton
                    onClick={toggleCollectionPanel}
                    icon={faTags}
                    variant="fade"
                    iconColor="primary"
                    size={36}
                    iconSize={16}
                  />
                )}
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
                      title: "Delete",
                      handler: () => {
                        handleRemoveUser(
                          {
                            userIds:
                              selectedEntry?.map((item) => item._id) || [],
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
      </div>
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
          dynamicFilterClient={allTags?.length ? JSON.stringify(allTags) : ""}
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

export default Participants;
