"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React from "react";
import { columns } from "./table/User.table";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";

const AdminParticipant = ({ params }: { params: { space: string } }) => {
  const { data } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: 1,
      spaceId: params.space,
    },
  });
  return (
    <AdminWrapper padding="2rem">
      <Table data={data?.getAllMembersOfASpace.users ?? []} columns={columns} />
    </AdminWrapper>
  );
};

export default AdminParticipant;
