"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { useEffect, useState } from "react";
import { columns } from "../partials/table/User.table";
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
import { PaginationState } from "@tanstack/react-table";
import InviteModal from "../partials/invite/Invite.component";

const AdminParticipant = ({ params }: { params: { space: string } }) => {
  const [inviteModal, setInviteModal] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });
  console.log({ pageIndex, pageSize });
  const { data, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: pageIndex + 1,
      spaceId: params.space,
    },
  });

  useEffect(() => {
    fetchMore({
      variables: {
        page: pageIndex + 1,
      },
    });
  }, [fetchMore, pageIndex]);

  return (
    <AdminWrapper padding="2rem 24rem 2rem 6rem">
      <InviteModal show={inviteModal} onHide={() => setInviteModal(false)} />
      <div className={styles.close}>
        <IconButton icon={faTimes} size={30} iconSize={20} variant="secondary" />
      </div>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <Headline title="Users" icon={faUserGear} />
          <button className={styles.settings__button} onClick={() => setInviteModal(true)}>
            <Icon icon={faPlus} className="mr-10" />
            Add Member
          </button>
        </div>
        <div className="flex jc-center mb-30">
          <Switchmenu />
        </div>
        <Table
          data={data?.getAllMembersOfASpace.users ?? []}
          columns={columns}
          pageIndex={pageIndex}
          pageSize={pageSize}
          setPagination={setPagination}
        />
      </div>
    </AdminWrapper>
  );
};

export default AdminParticipant;
