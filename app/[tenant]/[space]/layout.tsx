import { GET_MY_SPACES, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery, SpaceType } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import StreamLayout from "./wrapper";
import { headers } from "next/headers";
import PanelProvider from "context/Panel.context";

import styles from "./layout.module.scss";
import Sidemenu from "@atomic/organism/Sidemenu/Sidemenu.component";
import React from "react";
import RoomProvider from "context/Room.context";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
  left: React.ReactNode;
  center: React.ReactNode;
  right: JSX.Element;
}
const regex = /rooms\/([^\/]+)/;
async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, center } = props;
  const { space } = params;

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

  return (
    <SpaceProvider params={params} data={data!?.getSpaceById}>
      <RoomProvider space={space}>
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
