"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Header from "@atomic/organism/Header/Header.component";
import Menu from "@atomic/organism/Sidemenu/Sidemenu.component";
import { faBooks } from "@fortawesome/pro-light-svg-icons";
import styles from "./layout.module.scss";
import { useReducer, createContext } from "react";
import { TSpace, TSpaceAction, reducer, space } from "./layout.reducer";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BY_ID } from "@graphql/space.graphql";

interface SpaceLayoutProps {
  params: {
    space: string;
  };
  children: React.ReactNode;
}
function SpaceLayout({ children, params }: SpaceLayoutProps) {
  const spaceId = params.space;
  const [state, dispatch] = useReducer(reducer, { ...space, id: spaceId });

  useQuery(GET_SPACE_BY_ID, {
    variables: {
      spaceId,
    },
    skip: !spaceId,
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
        <Panel
          always
          width="17%"
          icon={faBooks}
          open={state.panel.left}
          onToggle={() =>
            dispatch({
              type: "TOGGLE_PANEL",
              payload: "left",
            })
          }
        >
          <Menu isGlobal={false} />
        </Panel>
        {children}
      </div>
    </SpaceContext.Provider>
  );
}

export default SpaceLayout;

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}
export const SpaceContext = createContext<ISpaceContext>({ state: space, dispatch: () => {} });
