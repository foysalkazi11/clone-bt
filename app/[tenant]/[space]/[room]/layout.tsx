// "use client";
import { GET_A_SPACE_GLOBAL, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider, { HomeSpace } from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery } from "@type/graphql";
import { ApolloQueryResult, useQuery } from "@apollo/client";
import StreamLayout from "./wrapper";
import FitProvider from "context/Fit.context";
import PanelProvider from "context/Panel.context";
import styles from "./layout.module.scss";
import React from "react";
import RoomProvider from "context/Room.context";
import MuteStatusProvider from "context/Mute.context";
import getUser from "utils/server/getUser";
import MeetupCallWrapper from "@atomic/ui/meetup/meetupCallWrapper/MeetupCallWrapper.component";
import ChildrenWrapper from "./ChildrenWrapper";
import { createDynamicMetadata } from "utils/createMetadata";
import { Metadata, ResolvingMetadata } from "next";
// import { useUser } from "context/Auth.context";

interface SpaceLayoutProps {
  params: Promise<{ tenant: string; space: string; room: string }>;
  sidemenu: React.ReactNode;
  center: React.ReactNode;
  children: React.ReactNode;
}
const regex = /rooms\/([^\/]+)/;
type TSpaceData = SpaceQuery["getSpaceById"];

async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, center, sidemenu } = props;
  const resolvedParams = await params;
  const { space, tenant } = resolvedParams;
  const user = await getUser();

  const isHome = space === "home";
  const client = await getClient();

  let data: TSpaceData | undefined;

  if (!tenant || tenant == "_next" || tenant == "favicon.ico") return <></>;

  try {
    if (!isHome) {
      // Always try GET_SPACE_BY_ID first — works for authenticated users and dev tokens
      const spaceData = await client.query({
        query: GET_SPACE_BY_ID,
        variables: { spaceId: space },
      });
      data = spaceData?.data?.getSpaceById;
    }
  } catch {
    // Authenticated query failed — try public fallback
    try {
      const globalSpaceData = await client.query({
        query: GET_A_SPACE_GLOBAL,
        variables: { input: { spaceId: space, tenantId: tenant } },
      });
      data = globalSpaceData?.data?.getASpaceGlobal;
    } catch (error) {
      console.error("[SpaceLayout] Both space queries failed:", error);
      // data stays undefined → HomeSpace fallback
    }
  }
  return (
    <SpaceProvider params={resolvedParams as Params} data={data ?? HomeSpace}>
      <FitProvider>
      <RoomProvider space={space}>
        <PanelProvider>
          {/* <MeetupContextProvider> */}
          <MuteStatusProvider>
            <MeetupCallWrapper />
            <ChildrenWrapper left={sidemenu} center={center} right={children} />
          </MuteStatusProvider>
          {/* </MeetupContextProvider> */}
        </PanelProvider>
      </RoomProvider>
      </FitProvider>
    </SpaceProvider>
  );
}

export default SpaceLayout;
export async function generateMetadata(
  props: SpaceLayoutProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return await createDynamicMetadata({ params: props.params, searchParams: undefined }, parent);
}

const DEFAULT_SPACE: Partial<ApolloQueryResult<SpaceQuery>> = {
  data: {
    getSpaceById: HomeSpace,
  },
};
