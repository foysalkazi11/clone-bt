import { GET_MY_SPACES, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery, SpaceType } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import RoomProvider from "context/Room.context";
import StreamLayout from "./wrapper";
import { headers } from "next/headers";
import { GET_ROOM } from "@graphql/room.graphql";
import Menu from "@atomic/atoms/Menu/Menu.component";
import PanelProvider from "context/Panel.context";

import styles from "./layout.module.scss";
import Sidemenu from "@atomic/organism/Sidemenu/Sidemenu.component";
import React from "react";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
  left: React.ReactNode;
  center: React.ReactNode;
  right: JSX.Element;
}
const regex = /rooms\/([^\/]+)/;
async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, left, center, right } = props;
  const { space } = params;

  const header = headers();
  // PATHNAME IS NOT GETTING REFRESHED
  const pathname = header.get("Pathname");
  console.log({ pathname });
  const room = header.get("Pathname")?.match(regex)?.[1];

  const isHome = space === "home";

  const client = getClient();

  const { data: mySpaces } = await client.query({
    query: GET_MY_SPACES,
  });

  const { data } = isHome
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
        <PanelProvider>
          <div className={styles.container}>
            <Sidemenu
              isHome={isHome}
              params={params}
              spaces={mySpaces["getMySpaces"]}
              archives={[]}
            />
            {center}
            <StreamLayout>{children}</StreamLayout>

            {/* <Wrapper>{children}</Wrapper> */}
            {/* {React.cloneElement(right, {})} */}
            {/* <Wrapper>{children}</Wrapper> */}
            {/* {right} */}
            {/* {isHome && pathname?.includes("settings") ? (
              right
            ) : (
            )} */}
          </div>
        </PanelProvider>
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
