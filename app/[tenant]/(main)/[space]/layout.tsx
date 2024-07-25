import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { GET_MY_SPACES, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider from "context/Space.context";
import { getClient } from "library/apollo/server";
import { SpaceQuery, SpaceType } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import RoomProvider from "context/Room.context";
import { GET_TENANT_SUMMARY } from "@graphql/tenant.graphql";
import PanelProvider from "context/Panel.context";
import StreamLayout from "./wrapper";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
}
async function SpaceLayout(props: SpaceLayoutProps) {
  const { children, params, center, right } = props;
  const { space, tenant } = params;
  const isHome = space === "home";

  console.log({ right });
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
  const { data: mySpaces } = await client.query({
    query: GET_MY_SPACES,
  });
  const { data: tenantData } = await client.query({
    query: GET_TENANT_SUMMARY,
    variables: {
      tenantId: tenant,
    },
  });

  return (
    <PanelProvider>
      <RoomProvider space={params.space}>
        <SpaceProvider params={params} data={data!?.getSpaceById}>
          <div className={styles.container}>
            <Menu
              isHome={isHome}
              params={params}
              spaces={mySpaces["getMySpaces"]}
              archives={[]}
            />
            {center}
            <StreamLayout>{children}</StreamLayout>
          </div>
        </SpaceProvider>
      </RoomProvider>
    </PanelProvider>
  );
}

export default SpaceLayout;

const DEFAULT_SPACE: Partial<ApolloQueryResult<SpaceQuery>> = {
  data: {
    getSpaceById: {
      _id: "home",
      name: "",
      isEnabledJoin: false,
      isPublishedToDiscovery: false,
      image: null,
      slug: "",
      spaceType: SpaceType.Community,
      participantsSettings: {
        chatHistory: false,
        directMessage: false,
        location: false,
        meetCall: false,
        profileView: false,
      },
      streamSettings: {
        createPosts: false,
        createRooms: false,
        inviteParticipants: false,
        libraryCollections: false,
      },
    },
  },
};
