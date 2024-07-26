import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery, SpaceType } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import RoomProvider from "context/Room.context";
import StreamLayout from "./wrapper";
import { headers } from "next/headers";
import { GET_ROOM } from "@graphql/room.graphql";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
}
const regex = /rooms\/([^\/]+)/;
async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, left, center, right } = props;
  const { space } = params;

  const header = headers();
  const room = header.get("Pathname")?.match(regex)?.[1];

  const client = getClient();
  const { data } =
    space === "home"
      ? DEFAULT_SPACE
      : await client.query({
          query: GET_SPACE_BY_ID,
          variables: {
            spaceId: space,
          },
        });
  const { data: roomData } = room
    ? await client.query({
        query: GET_ROOM,
        variables: {
          input: {
            spaceId: space,
            spaceRoomId: room,
          },
        },
      })
    : { data: { getSpaceRoomById: null } };

  return (
    <SpaceProvider params={params} data={data!?.getSpaceById}>
      <RoomProvider slug={room ?? ""} data={roomData?.getSpaceRoomById}>
        {center}
        <StreamLayout>{children}</StreamLayout>
      </RoomProvider>
    </SpaceProvider>
  );
}

export default SpaceLayout;

const DEFAULT_SPACE: Partial<ApolloQueryResult<SpaceQuery>> = {
  data: {
    getSpaceById: HomeSpace,
  },
};
