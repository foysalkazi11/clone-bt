import { GET_ROOM } from "@graphql/room.graphql";
import RoomProvider from "context/Room.context";
import { getClient } from "library/apollo/server";
import React from "react";

const RoomLayout = async (
  props: React.PropsWithChildren<{ params: Params }>,
) => {
  const { children, params } = props;
  const { space, room } = params;

  const client = getClient();

  const { data: roomData } = await client.query({
    query: GET_ROOM,
    variables: {
      input: {
        spaceId: space,
        spaceRoomId: room,
      },
    },
  });

  return (
    <RoomProvider slug={room ?? ""} data={roomData?.getSpaceRoomById}>
      {children}
    </RoomProvider>
  );
};

export default RoomLayout;
