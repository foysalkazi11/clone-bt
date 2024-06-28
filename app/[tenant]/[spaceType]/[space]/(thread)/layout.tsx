import Header from "@atomic/organism/Header/space/Header.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { GET_MY_SPACES, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider from "context/Space.context";
import { getClient } from "library/apollo/server";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { SpaceQuery, SpaceType } from "@type/graphql";
import { ApolloQueryResult } from "@apollo/client";
import RoomProvider from "context/Room.context";
import { GET_TENANT_SUMMARY } from "@graphql/tenant.graphql";

interface SpaceLayoutProps {
  params: Params;
  children: React.ReactNode;
}
async function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const { space, tenant, spaceType } = params;
  const isHome = space === "home";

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
  const { data: archives } = await client.query({
    query: GET_ARCHIVES,
    variables: {
      spaceId: space,
    },
  });
  const { data: tenantData } = await client.query({
    query: GET_TENANT_SUMMARY,
    variables: {
      tenantId: tenant,
    },
  });

  // const { id, existInTenant } = useUser();

  // const router = useRouter();
  // useNotification(space);

  /** When user doesn't exist in tenant but tries to visit space level pages */
  // if (!existInTenant && id !== "") {
  //   router.push(`/${tenant}`);
  // }

  return (
    <SpaceProvider params={params} data={data!?.getSpaceById}>
      <div className={styles.container}>
        <Header
          isHome={isHome}
          tenant={tenant}
          tenantName={tenantData?.getATenantByTenantId?.tenantName!}
          space={data!.getSpaceById}
        />
        <Menu
          isHome={isHome}
          params={params}
          spaces={mySpaces["getMySpaces"]}
          archives={archives["getAllSpaceArchives"]}
        />
        {children}
      </div>
    </SpaceProvider>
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
      spaceImage: null,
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
