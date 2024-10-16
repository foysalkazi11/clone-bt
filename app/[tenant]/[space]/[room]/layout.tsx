import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import StreamLayout from "./wrapper";
import PanelProvider from "context/Panel.context";
import styles from "./layout.module.scss";
import React from "react";
import RoomProvider from "context/Room.context";
import MuteStatusProvider from "context/Mute.context";
import MeetupContextProvider from "context/Meetup.context";

interface SpaceLayoutProps {
  params: Params;
  // Left Panel
  sidemenu: React.ReactNode;
  // Center Panel
  center: React.ReactNode;
  // Right Panel
  children: React.ReactNode;
}
const regex = /rooms\/([^\/]+)/;

async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, center, sidemenu } = props;
  const { space, tenant } = params;

  const isHome = space === "home";
  const client = getClient();

  // const { data: mySpaces } = await client.query({
  //   query: GET_MY_SPACES,
  // });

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
          <MeetupContextProvider>
            <MuteStatusProvider>
              <div className={styles.container}>
                {sidemenu}
                {center}
                <StreamLayout>{children}</StreamLayout>
              </div>
            </MuteStatusProvider>
          </MeetupContextProvider>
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
