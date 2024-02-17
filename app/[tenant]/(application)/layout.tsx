"use client";
import Header from "@atomic/organism/Header/Header.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import styles from "./layout.module.scss";
import { useReducer } from "react";
import { reducer, space } from "./layout.reducer";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";
import SpaceContext from "context/Space.context";

interface SpaceLayoutProps {
  params: {
    tenant: string;
    space: string;
  };
  children: React.ReactNode;
}
function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const spaceId = params.space;
  const [state, dispatch] = useReducer(reducer, {
    ...space,
    id: spaceId,
    isHome: spaceId === "home",
    tenant: params.tenant,
  });

  useQuery(GET_SPACE_BY_ID, {
    variables: {
      spaceId,
    },
    skip: !spaceId || spaceId === "home",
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
