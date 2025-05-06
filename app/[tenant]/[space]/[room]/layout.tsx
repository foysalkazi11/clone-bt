// "use client";
import { GET_A_SPACE_GLOBAL, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery } from "@type/graphql";
import { ApolloQueryResult, useQuery } from "@apollo/client";
import StreamLayout from "./wrapper";
import PanelProvider from "context/Panel.context";
import styles from "./layout.module.scss";
import React from "react";
import RoomProvider from "context/Room.context";
import MuteStatusProvider from "context/Mute.context";
import getUser from "utils/server/getUser";
import DirectCallWrapper from "@atomic/ui/meetup/directCallWrapper/DirectCallWrapper.component";
// import { useUser } from "context/Auth.context";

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
type TSpaceData = SpaceQuery["getSpaceById"];

async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, center, sidemenu } = props;
  const { space, tenant } = params;
  const user = getUser();

  const isHome = space === "home";
  const client = getClient();

  let data: TSpaceData;

  if (user?.id && !isHome) {
    const spaceData = await client.query({
      query: GET_SPACE_BY_ID,
      variables: {
        spaceId: space,
      },
    });
    data = spaceData?.data?.getSpaceById;
  } else if (!user?.id && !isHome) {
    if (!tenant || tenant == "_next" || tenant == "favicon.ico") return <></>;
    const globalSpaceData = await client.query({
      query: GET_A_SPACE_GLOBAL,
      variables: {
        input: {
          spaceId: space,
          tenantId: tenant,
        },
      },
    });
    data = globalSpaceData?.data?.getASpaceGlobal;
  } else {
    const spaceData = await client.query({
      query: GET_SPACE_BY_ID,
      variables: {
        spaceId: space,
      },
    });
    data = spaceData?.data?.getSpaceById;
  }

  return (
    <SpaceProvider params={params} data={data}>
      <RoomProvider space={space}>
        <PanelProvider>
          {/* <MeetupContextProvider> */}
          <MuteStatusProvider>
            {/* <DirectCallWrapper /> */}
            <div className={styles.container}>
              {sidemenu}
              {center}

              <StreamLayout>{children}</StreamLayout>
            </div>
          </MuteStatusProvider>
          {/* </MeetupContextProvider> */}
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
