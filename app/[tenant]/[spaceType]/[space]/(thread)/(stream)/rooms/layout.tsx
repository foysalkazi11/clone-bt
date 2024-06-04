"use client";
import { useQuery } from "@apollo/client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import RoomList from "./partials/listing/List.component";
import RoomForm from "./partials/form/Form.component";
import { useParams } from "next/navigation";

const RoomLayout = ({ children }: { children: React.ReactNode }) => {
  const { id: spaceId } = useSpace();
  const [showForm, setShowForm] = useState(false);

  const { data, loading } = useQuery(GET_ALL_ROOMS, { variables: { spaceId } });
  const params = useParams<{ roomId: string }>();

  return (
    <SpaceWrapper>
      {params.roomId && children}
      {showForm ? (
        <RoomForm spaceId={spaceId} onClose={() => setShowForm(false)} />
      ) : (
        <RoomList
          loading={loading}
          rooms={data?.getAllSpaceRooms || []}
          showForm={() => setShowForm(true)}
        />
      )}
    </SpaceWrapper>
  );
};

export default RoomLayout;
