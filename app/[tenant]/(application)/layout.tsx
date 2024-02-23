"use client";
import Header from "@atomic/organism/Header/Header.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { useEffect, useReducer } from "react";
import { reducer, DefaultSpace } from "./layout.reducer";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceContext from "context/Space.context";
import { useParams } from "next/navigation";

interface SpaceLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}
function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const { space } = useParams<{ space: string }>();
  const [state, dispatch] = useReducer(reducer, DefaultSpace);

  useEffect(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        id: space,
        isHome: space === "home",
        tenant: params.tenant,
      },
    });
  }, [params.tenant, space]);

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

  return (
    <SpaceContext.Provider value={{ state, dispatch }}>
      <div className={styles.container}>
        <Header />
        <Menu />
        {children}
      </div>
    </SpaceContext.Provider>
  );
}

export default SpaceLayout;
