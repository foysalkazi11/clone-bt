"use client";

import { useQuery } from "@apollo/client";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { useSpace } from "context/Space.context";
import { useState } from "react";
import RoomForm from "./partials/form/Form.component";
import RoomList from "./partials/listing/List.component";

const RoomsPage = () => {
  const { id: spaceId } = useSpace();
  const [showForm, setShowForm] = useState(false);

  const { data, loading } = useQuery(GET_ALL_ROOMS, {
    variables: { input: { spaceId } },
  });

  return showForm ? (
    <RoomForm spaceId={spaceId} onClose={() => setShowForm(false)} />
  ) : (
    <RoomList
      loading={loading}
      rooms={data?.getAllSpaceRooms || []}
      showForm={() => setShowForm(true)}
    />
  );
};

export default RoomsPage;
