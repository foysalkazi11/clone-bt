"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { columns } from "./partials/table/User.table";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_ALL_MEMBERS, GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import Headline from "@atomic/molecules/Headline/Headline.component";
import { faFilter, faTags, faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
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
import ParticipantFilterCriteria from "./partials/ParticipantFilterCriteria/ParticipantFilterCriteria";
import Collections from "@atomic/molecules/Collections/Collections.component";
import { GET_ALL_GROUPS_FOR_A_TENANT } from "@graphql/collection.graphql";
import {
  Exact,
  FilterUserQuery,
  GroupType,
  JoinDateFilterObject,
  RoleType,
  SpaceType,
  UserFilterInput,
} from "@type/graphql";
import notification from "@atomic/atoms/Notification.component";
import { FILTER_USER } from "@graphql/tenant.graphql";
import useDebounce from "hooks/useDebounce";
import { useRouter } from "next/navigation";

interface PageProps {
  params?: any;
  searchParams?: any;
}

const AdminParticipant = ({ params, searchParams }: PageProps) => {
  const [inviteModal, setInviteModal] = useState(false);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [participantSearchInput, setParticipantSearchInput] = useState<string>("");
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] = useState<boolean>(false);
  const [allTags, setTags] = useState<TUserFilterCriteria[]>([]);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });
  const [rowSelection, setRowSelection] = React.useState({});
  const [singleCollectionItems, setSingleCollectionItems] = React.useState<string[]>([]);
  const debounceValue = useDebounce(participantSearchInput, 300);
  const router = useRouter();
  const spaceSlug = searchParams?.space;
  const tenant = params?.tenant;

  // const { data, fetchMore } = useQuery(GET_ALL_MEMBERS, {
  //   variables: {
  //     input: { page: pageIndex + 1, spaceId: "home" },
  //   },
  // });

  const [filterUserFormTenant, { data, loading, error }] = useLazyQuery(FILTER_USER);

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };
  // update collection items
  const updateSingleCollectionItems = (items: string[]) => {
    setSingleCollectionItems(items);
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
        const { data } = await filterUserFormTenant({ variables });
      } catch (error: any) {
        notification("error", error?.message || "Failed to filter");
      }
    },
    [filterUserFormTenant],
  );

  // filtered User
  const filteredEntries = useMemo(() => {
    if (singleCollectionItems.length) {
      const users = data?.filterUser.users.filter((user) => singleCollectionItems.includes(user._id)) || [];
      return { ...data?.filterUser, users, total: users?.length || 0 };
    }
    return data?.filterUser;
  }, [data?.filterUser, singleCollectionItems]);

  // selected user
  const selectedEntry = useMemo(() => {
    // Get keys from myObj
    const keysToSelect = Object.keys(rowSelection);
    // Filter myArr based on keys from myObj
    const users = filteredEntries?.users.filter((item, index) => keysToSelect.includes(index.toString()));
    return users;
  }, [filteredEntries?.users, rowSelection]);

  // check if tag exist
  const isTagExist = (filterCriteria: string, value: TUserFilterCriteria["value"]): boolean => {
    return allTags.some(
      (tag) => tag.filterCriteria === filterCriteria && JSON.stringify(tag.value) === JSON.stringify(value),
    );
  };

  // add tag
  const addTag = (newTag: TUserFilterCriteria) => {
    switch (newTag.filterCriteria) {
      case "Join Date":
        const isExist = allTags.some((tag) => tag.filterCriteria === newTag.filterCriteria);
        isExist
          ? setTags(allTags.map((tag) => (tag.filterCriteria === "Join Date" ? newTag : tag)))
          : setTags([...allTags, newTag]);
        break;
      case "Search Text":
        const isExistSearchText = allTags.some((tag) => tag.filterCriteria === newTag.filterCriteria);
        if (isExistSearchText && newTag?.value)
          setTags((prev) => prev.map((tag) => (tag.filterCriteria === "Search Text" ? newTag : tag)));
        if (isExistSearchText && !newTag?.value)
          setTags((prev) => prev.filter((tag) => tag.filterCriteria !== "Search Text"));
        if (!isExistSearchText && newTag?.value) setTags((prev) => [...prev, newTag]);
        break;

      default:
        if (!isTagExist(newTag.filterCriteria, newTag.value)) {
          setTags([...allTags, newTag]);
        }
        break;
    }
  };

  // remove tag
  const removeTag = (filterCriteria: string, value: TUserFilterCriteria["value"]) => {
    const filteredTags = allTags.filter(
      (tag) => tag.filterCriteria !== filterCriteria || JSON.stringify(tag.value) !== JSON.stringify(value),
    );
    setTags(filteredTags);
  };

  // filter participant base on search input
  // const filteredParticipants = useMemo(() => {
  //   if (participantSearchInput) {
  //     const filteredParticipants = data?.getAllUsers.users.filter((user) => {
  //       const firstName = user.member.firstName?.toLowerCase() || "";
  //       const lastName = user.member.lastName?.toLowerCase() || "";
  //       const displayName = user.member.displayName?.toLowerCase() || "";
  //       const searchInput = participantSearchInput?.toLowerCase() || "";
  //       if (
  //         displayName?.indexOf(searchInput) > -1 ||
  //         firstName?.indexOf(searchInput) > -1 ||
  //         lastName?.indexOf(searchInput) > -1
  //       ) {
  //         return true;
  //       }
  //     });
  //     return filteredParticipants;
  //   } else {
  //     return data?.getAllUsers.users;
  //   }
  // }, [data?.getAllUsers.users, participantSearchInput]);

  // useEffect(() => {
  //   fetchMore({
  //     variables: {
  //       page: pageIndex + 1,
  //     },
  //   });
  // }, [fetchMore, pageIndex]);

  const table = useReactTable({
    data: filteredEntries?.users ?? [],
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

  useEffect(() => {
    const userFilterInput: UserFilterInput = {};
    if (spaceSlug) {
      userFilterInput.individualSpace = spaceSlug;
    }

    allTags.forEach((tag) => {
      if (tag.filterCriteria === "Participant Type") {
        if (userFilterInput?.participantsTypes?.length) {
          userFilterInput.participantsTypes.push(RoleType[tag.value as keyof typeof RoleType]);
        } else {
          userFilterInput.participantsTypes = [RoleType[tag.value as keyof typeof RoleType]];
        }
      }

      if (tag.filterCriteria === "Space") {
        if (userFilterInput?.spaceTypes?.length) {
          userFilterInput.spaceTypes.push(SpaceType[tag.value as keyof typeof SpaceType]);
        } else {
          userFilterInput.spaceTypes = [SpaceType[tag.value as keyof typeof SpaceType]];
        }
      }

      if (tag.filterCriteria === "Join Date") {
        userFilterInput.joinDate = tag.value as JoinDateFilterObject;
      }

      if (tag.filterCriteria === "Search Text") {
        userFilterInput.searchText = tag.value as string;
      }
    });

    filterTenantUserByOptions({ input: userFilterInput });
  }, [filterTenantUserByOptions, allTags, spaceSlug]);

  useEffect(() => {
    addTag({ filterCriteria: "Search Text", value: debounceValue });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceValue]);

  return (
    <Fragment>
      <AdminWrapper padding="2rem 24rem 2rem 6rem">
        <InviteModal spaceSlug={spaceSlug} show={inviteModal} onHide={() => setInviteModal(false)} />
        <div className={styles.close}>
          <IconButton onClick={() => router.back()} icon={faTimes} size={30} iconSize={20} variant="secondary" />
        </div>
        <div className={styles.settings}>
          <div className={styles.settings__header}>
            <div className={styles.settings__headerLeft}>
              <Headline title="Participants" icon={faUserGear} />

              <FilterWithInput
                value={participantSearchInput}
                onChange={(e) => setParticipantSearchInput(e.target.value)}
                handleFilterButtonClick={toggleFilterPanel}
              />
            </div>
            <button className={styles.settings__button} onClick={() => setInviteModal(true)}>
              <Icon icon={faPlus} className="mr-10" />
              Add Participant
            </button>
          </div>
          <FilterResultWithMenu
            filterResults={filteredEntries?.total}
            tags={{
              criteria: allTags,
              removeHandler: removeTag,
            }}
            handleOpenCollectionForm={toggleCollectionPanel}
            isSelectedEntry={selectedEntry?.length ? true : false}
            isSingleCollectionItems={singleCollectionItems?.length ? true : false}
            updateSingleCollectionItems={updateSingleCollectionItems}
          />

          <Table table={table} />
        </div>
      </AdminWrapper>
      <AbsolutePanelPanel
        open={isOpenFilterPanel}
        onToggle={toggleFilterPanel}
        onOpen={() => setIsOpenFilterPanel(true)}
        direction="right"
        always
        icon={faFilter}
      >
        <ParticipantFilterCriteria
          onClose={() => setIsOpenFilterPanel(false)}
          isTagExist={isTagExist}
          addTag={addTag}
          spaceSlug={spaceSlug}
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
          tenant={tenant}
          isOpenCollectionPanel={isOpenCollectionPanel}
          onClosePanel={toggleCollectionPanel}
          selectedEntry={selectedEntry}
          updateSingleCollectionItems={updateSingleCollectionItems}
        />
      </AbsolutePanelPanel>
    </Fragment>
  );
};

export default AdminParticipant;
