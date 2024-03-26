"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { useEffect, useState } from "react";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import Headline from "@atomic/molecules/Headline/Headline.component";
import { faGrid2, faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import Switchmenu from "@atomic/molecules/Switchmenu/Switchmenu.component";
import { PaginationState } from "@tanstack/react-table";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const AdminParticipant = () => {
  const [inviteModal, setInviteModal] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });

  const navigation = useNavigation();
  const { data, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: pageIndex + 1,
      spaceId: "home",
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
      <div className={styles.close}>
        <IconButton icon={faTimes} size={30} iconSize={20} variant="secondary" />
      </div>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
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
        </div>
        {/* <Table
          data={data?.getAllMembersOfASpace.users ?? []}
          columns={[]}
          pageIndex={pageIndex}
          pageSize={pageSize}
          setPagination={setPagination}
        /> */}
      </div>
    </AdminWrapper>
  );
};

export default AdminParticipant;
