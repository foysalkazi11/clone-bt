import Header from "@atomic/organism/Spaceheader/Spaceheader.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { Fragment, useEffect, useReducer } from "react";
import { reducer, DefaultSpace } from "./layout.reducer";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceProvider from "context/Space.context";
import useNotification from "hooks/api/useNotification";
import { useUser } from "context/Auth.context";
import { useRouter } from "next/navigation";
import { TSpaceType } from "data/menu";
import { getClient } from "library/apollo/server";

interface SpaceLayoutProps {
  params: {
    tenant: string;
    space: string;
    spaceType: TSpaceType;
  };
  children: React.ReactNode;
}
async function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const { space, tenant, spaceType } = params;
  const isHome = space === "home";

  const client = getClient();
  const { data } = await client.query({
    query: GET_SPACE_BY_ID,
    variables: {
      spaceId: space,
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
    <SpaceProvider params={params} data={data.getSpaceById}>
      <div className={styles.container}>
        <Header isHome={isHome} tenant={tenant} space={data.getSpaceById} />
        {/* <Menu tenant={tenant} space={space} spaceType={spaceType} /> */}
        {children}
      </div>
    </SpaceProvider>
  );
}

export default SpaceLayout;
