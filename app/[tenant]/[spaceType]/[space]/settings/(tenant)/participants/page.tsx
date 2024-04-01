"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { Fragment, useCallback, useEffect, useState } from "react";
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
import { Exact, GroupType, JoinDateFilterObject, RoleType, SpaceType, UserFilterInput } from "@type/graphql";
import notification from "@atomic/atoms/Notification.component";
import { FILTER_USER } from "@graphql/tenant.graphql";
import useDebounce from "hooks/useDebounce";
import { useRouter } from "next/navigation";
import { PageProps } from ".next/types/app/page";

const AdminParticipant = (props: PageProps) => {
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
  const debounceValue = useDebounce(participantSearchInput, 300);
  const router = useRouter();

  // const { data, fetchMore } = useQuery(GET_ALL_MEMBERS, {
  //   variables: {
  //     input: { page: pageIndex + 1, spaceId: "home" },
  //   },
  // });

  const [filterUserFormTenant, { data, loading, error }] = useLazyQuery(FILTER_USER);

  const [getAllGroupsForATenant, groupsState] = useLazyQuery(GET_ALL_GROUPS_FOR_A_TENANT);

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };

  const handleGetAllGroupsForATenant = async () => {
    try {
      await getAllGroupsForATenant({ variables: { groupType: "USER" as GroupType } });
    } catch (error) {
      notification("error", "Failed to get all Collections");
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
        const { data } = await filterUserFormTenant({ variables });
        return data?.filterUser;
      } catch (error) {
        return [];
      }
    },
    [filterUserFormTenant],
  );

  // check if tag exist
  const isTagExist = (filterCriteria: string, value: TUserFilterCriteria["value"]): boolean => {
    return allTags.some(
      (tag) => tag.filterCriteria === filterCriteria && JSON.stringify(tag.value) === JSON.stringify(value),
    );
  };

  // add tag
  const addTag = (newTag: TUserFilterCriteria) => {
    if (newTag.filterCriteria === "Join Date") {
      const isExist = allTags.some((tag) => tag.filterCriteria === newTag.filterCriteria);
      isExist
        ? setTags(allTags.map((tag) => (tag.filterCriteria === "Join Date" ? newTag : tag)))
        : setTags([...allTags, newTag]);
    } else {
      if (!isTagExist(newTag.filterCriteria, newTag.value)) {
        setTags([...allTags, newTag]);
      }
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
    data: data?.filterUser?.users ?? [],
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

  useEffect(() => {
    const userFilterInput: UserFilterInput = {};
    if (props.searchParams?.space) {
      userFilterInput.spaceIds = [props.searchParams.space];
    }
    if (debounceValue) {
      userFilterInput.searchText = debounceValue;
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
    });

    filterTenantUserByOptions({ input: userFilterInput });
  }, [filterTenantUserByOptions, debounceValue, allTags, props.searchParams?.space]);

  return (
    <Fragment>
      <AdminWrapper padding="2rem 24rem 2rem 6rem">
        <InviteModal show={inviteModal} onHide={() => setInviteModal(false)} />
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
            filterResults={data?.filterUser.total}
            tags={{
              criteria: allTags,
              removeHandler: removeTag,
            }}
            handleOpenCollectionForm={toggleCollectionPanel}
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
        <Collections />
      </AbsolutePanelPanel>
    </Fragment>
  );
};

export default AdminParticipant;
