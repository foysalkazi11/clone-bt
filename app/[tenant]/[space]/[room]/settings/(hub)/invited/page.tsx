"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FilterResultWithMenu from "@atomic/molecules/Filter/FilterResultWithMenu/FilterResultWithMenu.component";
import FilterWithInput from "@atomic/molecules/Filter/FilterWithInput/FilterWithInput.component";
import Table from "@atomic/molecules/Table/Table.component";
import { faArrowLeftLong, faFilter } from "@fortawesome/pro-light-svg-icons";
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
import {
  GET_SPACE_INVITE_INFO,
  GET_TENANT_INVITE_INFO,
} from "@graphql/invited.graphql";
import {
  FilterInviteInput,
  InviteStatusType,
  JoinDateFilterObject,
  RoleType,
} from "@type/graphql";
import { useRouter } from "next/navigation";
import FilteringOptions from "@atomic/molecules/Filter/FilteringOptions/FilteringOptions";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import useDebounce from "hooks/useDebounce";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { faUserGear } from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { TInviteUser } from "@atomic/organism/invite/sentInvite/SentInvite.component";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const InvitedList = ({ params, searchParams }: PageProps) => {
  const [searchInput, setSearchInput] = React.useState<string>("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState({});
  const [{ pageIndex, pageSize }, setPagination] =
    React.useState<PaginationState>({
      pageIndex: 1,
      pageSize: 8,
    });

  const spaceId = params?.space !== "home" ? params?.space : "";

  const [getTenantInviteInfo, { data: tenantInviteInfoData }] = useLazyQuery(
    GET_TENANT_INVITE_INFO,
  );
  const [getSpaceInviteInfo, { data: spaceInviteInfoData }] = useLazyQuery(
    GET_SPACE_INVITE_INFO,
  );
  const router = useRouter();
  const [isOpenFilterPanel, setIsOpenFilterPanel] =
    React.useState<boolean>(false);
  const [allTags, setTags] = React.useState<TUserFilterCriteria[]>([]);
  const debounceValue = useDebounce(searchInput, 300);

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  // filtered User
  const filteredEntries = React.useMemo(() => {
    let data: { total: number; user: TInviteUser[] | undefined } = {
      total: 0,
      user: [],
    };
    if (spaceId) {
      const result = spaceInviteInfoData?.getSpaceInviteInfo;
      const user: TInviteUser[] | undefined = result?.spaceInvites.map(
        ({ _id, role, status, userId, createdAt, message }) => ({
          _id,
          role,
          status,
          firstName: userId?.firstName,
          lastName: userId?.lastName,
          email: userId?.email,
          image: userId?.image,
          displayName: userId?.displayName,
          createdAt,
          message,
          spaceId,
          userId: userId?._id,
        }),
      );
      return (data = { ...data, total: result?.total || 0, user });
    }
    const result = tenantInviteInfoData?.getTenantInviteInfo;
    const user: TInviteUser[] | undefined = result?.tenantInvites.map(
      ({
        _id,
        email,
        firstName,
        lastName,
        status,
        role,
        displayName,
        createdBy,
        createdAt,
        message,
      }) => ({
        _id,
        email,
        firstName,
        lastName,
        status,
        role,
        displayName,
        image: createdBy?.image,
        createdAt,
        message,
        spaceId: "",
        userId: "",
      }),
    );
    return (data = { ...data, total: result?.total || 0, user });
  }, [
    spaceId,
    spaceInviteInfoData?.getSpaceInviteInfo,
    tenantInviteInfoData?.getTenantInviteInfo,
  ]);

  useEffect(() => {
    addTag({ filterCriteria: "Search Text", value: debounceValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  const arrangeUserInput = (allTags: TUserFilterCriteria[] = []) => {
    let userFilterInput: FilterInviteInput = {};
    allTags.forEach((tag) => {
      if (tag.filterCriteria === "Status") {
        if (userFilterInput?.status?.length) {
          userFilterInput.status.push(
            InviteStatusType[tag.value as keyof typeof InviteStatusType],
          );
        } else {
          userFilterInput.status = [
            InviteStatusType[tag.value as keyof typeof InviteStatusType],
          ];
        }
      }

      if (tag.filterCriteria === "Role") {
        if (userFilterInput?.inviteRole?.length) {
          userFilterInput.inviteRole.push(
            RoleType[tag.value as keyof typeof RoleType],
          );
        } else {
          userFilterInput.inviteRole = [
            RoleType[tag.value as keyof typeof RoleType],
          ];
        }
      }

      if (tag.filterCriteria === "Join Date") {
        userFilterInput.inviteSentDate = tag.value as JoinDateFilterObject;
      }

      if (tag.filterCriteria === "Search Text") {
        userFilterInput.searchText = tag.value as string;
      }
    });

    return userFilterInput;
  };

  useEffect(() => {
    const userFilterInput = arrangeUserInput(allTags);
    if (spaceId) {
      let variables = {
        input: {
          limit: pageSize,
          page: pageIndex,
          spaceId: spaceId,
          filterInvite: userFilterInput,
        },
      };
      getSpaceInviteInfo({ variables });
      return;
    }
    let variables = {
      input: {
        limit: pageSize,
        page: pageIndex,
        filterInvite: userFilterInput,
      },
    };
    getTenantInviteInfo({ variables });
  }, [
    allTags,
    getSpaceInviteInfo,
    getTenantInviteInfo,
    pageIndex,
    pageSize,
    spaceId,
  ]);

  // table settings
  const table = useReactTable({
    data: filteredEntries.user || [],
    columns: columns,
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

  // filter criteria options
  const participantFilterCriteria = React.useMemo(() => {
    let filterCriteria = [
      {
        filterCriteria: "Role",
        options: spaceId
          ? ["Member", "User", "Guest", "Moderator", "Facilitator", "All"]
          : ["Member", "Owner", "User", "Admin", "Organizer", "All"],
      },

      {
        filterCriteria: "Status",
        options: ["Pending", "Accepted", "Rejected", "Expired"],
      },
      {
        filterCriteria: "Join Date",
        options: ["After", "At", "Before", "Between"],
      },
    ];

    return filterCriteria;
  }, [spaceId]);

  let participantsRoute = "participants";
  if (spaceId) {
    participantsRoute = "space-participant";
  }

  const { toSpace } = useNavigation();

  // const participants = toSpace({
  //   spaceType: params?.spaceType,
  //   space: params?.space,
  //   page: routes.settings.space.participants,
  //   queryParams: {
  //     space: params?.space,
  //   },
  // });

  const isMd = useMediaQuery("md");
  return (
    <SettingPageWrapper>
      {/* <AdminHeader
        onClose={() => router.back()}
        middleIcon={faUserGear}
        middleText="View Invites"
      /> */}
      <div className={styles.inviteContainer}>
        {/* <InviteModal spaceSlug={spaceSlug} show={inviteModal} onHide={() => setInviteModal(false)} /> */}
        {/* <div className={styles.close}>
            <Headline
              title="Send Invites"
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
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                handleFilterButtonClick={toggleFilterPanel}
              />
            </div>
            <button
              className={styles.settings__button}
              onClick={() => router.push(participantsRoute)}
            >
              <Icon icon={faArrowLeftLong} />
              <p className={styles.settings__button__text}>Participants</p>
            </button>
          </div>
          <FilterResultWithMenu
            filterResults={filteredEntries?.total}
            tags={{
              criteria: allTags,
              removeHandler: removeTag,
            }}
            // handleOpenCollectionForm={toggleCollectionPanel}
            // isSelectedEntry={selectedEntry?.length ? true : false}
          />

          <Table
            table={table}
            pagination={true}
            totalCount={filteredEntries.total}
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
          spaceSlug={spaceId}
          filterCriteriaOption={participantFilterCriteria}
        />
      </AbsolutePanelPanel>
    </SettingPageWrapper>
  );
};

export default InvitedList;
