"use client";
import { useQuery } from "@apollo/client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import Meetups from "app/[space]/meetups/partials/meetups/Meetups.component";
import { useSpace } from "hooks/useSpace";
import React, { useState } from "react";
import RoomList from "./listing/List.component";
import RoomForm from "./form/Form.component";

const MeetupsPage = () => {
  const { id: spaceId } = useSpace();
  const [showForm, setShowForm] = useState(false);

  const { data } = useQuery(GET_ALL_ROOMS, { variables: { spaceId } });

  return (
    <SpaceWrapper>
      {showForm ? (
        <RoomForm spaceId={spaceId} onClose={() => setShowForm(false)} />
      ) : (
        <RoomList rooms={data?.getAllSpaceRooms || []} showForm={() => setShowForm(true)} />
      )}
    </SpaceWrapper>
  );
};

export default MeetupsPage;
