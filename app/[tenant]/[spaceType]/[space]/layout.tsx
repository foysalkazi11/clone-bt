"use client";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import Header from "@atomic/organism/Spaceheader/Spaceheader.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { Fragment, useEffect, useReducer } from "react";
import { reducer, DefaultSpace } from "./layout.reducer";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceContext from "context/Space.context";
import useNotification from "hooks/api/useNotification";
import { useUser } from "context/Auth.context";
import { useRouter } from "next/navigation";
import { TSpaceType } from "data/menu";

interface SpaceLayoutProps {
  params: {
    tenant: string;
    space: string;
    spaceType: TSpaceType;
  };
  children: React.ReactNode;
}
function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const { space, tenant, spaceType } = params;
  const { id, existInTenant } = useUser();

  const router = useRouter();
  const [state, dispatch] = useReducer(reducer, DefaultSpace);

  useEffect(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        id: space,
        isHome: space === "home",
        tenant: tenant,
      },
    });
  }, [space, tenant]);

  useQuery(GET_SPACE_BY_ID, {
    variables: {
      spaceId: space,
    },
    skip: !space || space === "home",
    onCompleted(data) {
      dispatch({
        type: "SET_SPACE",
        payload: data.getSpaceById,
      });
    },
  });

  useNotification(space);

  /** When user doesn't exist in tenant but tries to visit space level pages */
  if (!existInTenant && id !== "") {
    router.push(`/${tenant}`);
  }

  return (
    <Fragment>
      <SpaceContext.Provider value={{ state, dispatch }}>
        <div className={styles.container}>
          ss
          <Header />
          <Menu tenant={tenant} space={space} spaceType={spaceType} />
          {children}
        </div>
      </SpaceContext.Provider>
      <ProgressBar height="2px" color="#fe5d1f" options={{ showSpinner: false }} shallowRouting />
    </Fragment>
  );
}

export default SpaceLayout;
