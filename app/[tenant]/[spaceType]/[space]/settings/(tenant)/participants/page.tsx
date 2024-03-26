"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { Fragment, useEffect, useMemo, useState } from "react";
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
import { GroupType } from "@type/graphql";
import notification from "@atomic/atoms/Notification.component";

const AdminParticipant = () => {
  const [inviteModal, setInviteModal] = useState(false);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [participantSearchInput, setParticipantSearchInput] = useState<string>("");
  const [isOpenFilterPanel, setIsOpenFilterPanel] = useState<boolean>(false);
  const [isOpenCollectionPanel, setIsOpenCollectionPanel] = useState<boolean>(false);
  const [allTags, setTags] = useState<string[]>([]);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });
  const { data, fetchMore } = useQuery(GET_ALL_MEMBERS, {
    variables: {
      input: { page: pageIndex + 1, spaceId: "home" },
    },
  });

  const [getAllGroupsForATenant, groupsState] = useLazyQuery(GET_ALL_GROUPS_FOR_A_TENANT);

  const handleGetAllGroupsForATenant = async () => {
    try {
      await getAllGroupsForATenant({ variables: { groupType: "USER" as GroupType } });
    } catch (error) {
      notification("error", "Failed to get all Collections");
    }
  };

  // check if already exists
  const isTagExist = (tag: string) => allTags.includes(tag);

  // add new tag
  const addTag = (tag: string) => {
    if (!isTagExist(tag)) {
      setTags((pre) => [...pre, tag]);
    }
  };

  // remove tag
  const removeTag = (tag: string) => {
    if (isTagExist(tag)) {
      setTags((pre) => pre.filter((preTag) => preTag !== tag));
    }
  };

  // filter participant base on search input
  const filteredParticipants = useMemo(() => {
    if (participantSearchInput) {
      const filteredParticipants = data?.getAllUsers.users.filter((user) => {
        const firstName = user.member.firstName?.toLowerCase() || "";
        const lastName = user.member.lastName?.toLowerCase() || "";
        const displayName = user.member.displayName?.toLowerCase() || "";
        const searchInput = participantSearchInput?.toLowerCase() || "";
        if (
          displayName?.indexOf(searchInput) > -1 ||
          firstName?.indexOf(searchInput) > -1 ||
          lastName?.indexOf(searchInput) > -1
        ) {
          return true;
        }
      });
      return filteredParticipants;
    } else {
      return data?.getAllUsers.users;
    }
  }, [data?.getAllUsers.users, participantSearchInput]);

  useEffect(() => {
    fetchMore({
      variables: {
        page: pageIndex + 1,
      },
    });
  }, [fetchMore, pageIndex]);

  const table = useReactTable({
    data: filteredParticipants ?? [],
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

  // toggle filter panel
  const toggleFilterPanel = () => {
    setIsOpenFilterPanel(!isOpenFilterPanel);
  };

  // toggle collection panel
  const toggleCollectionPanel = () => {
    setIsOpenCollectionPanel(!isOpenCollectionPanel);
  };

  return (
    <Fragment>
      <AdminWrapper padding="2rem 24rem 2rem 6rem">
        <InviteModal show={inviteModal} onHide={() => setInviteModal(false)} />
        <div className={styles.close}>
          <IconButton icon={faTimes} size={30} iconSize={20} variant="secondary" />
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
            filterResults={filteredParticipants?.length}
            tags={{
              chips: allTags,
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
