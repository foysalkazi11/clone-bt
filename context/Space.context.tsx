"use client";

import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import {
  TSpace,
  TSpaceAction,
  DefaultSpace,
  reducer,
} from "app/[tenant]/[spaceType]/[space]/(thread)/layout.reducer";
import { Fragment, createContext, useEffect, useReducer } from "react";
import { SpaceQuery } from "@type/graphql";

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}

export const SpaceContext = createContext<ISpaceContext>({
  state: DefaultSpace,
  dispatch: () => {},
});

interface SpaceProviderProps {
  children: React.ReactNode;
  data: SpaceQuery["getSpaceById"];
  params: Params;
}

const SpaceProvider = (props: SpaceProviderProps) => {
  const { children, params, data } = props;
  const { space, tenant } = params;

  const [state, dispatch] = useReducer(reducer, DefaultSpace);

  useEffect(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        id: space,
        isHome: space === "home",
        tenant: tenant,
        space: data,
      },
    });
  }, [data, space, tenant]);

  return (
    <Fragment>
      <SpaceContext.Provider value={{ state: state, dispatch: () => {} }}>
        {children}
      </SpaceContext.Provider>{" "}
      <ProgressBar
        height="2px"
        color="#fe5d1f"
        options={{ showSpinner: false }}
        shallowRouting
      />
    </Fragment>
  );
};

export default SpaceProvider;
