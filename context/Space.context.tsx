"use client";

import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import {
  Fragment,
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";
import {
  SpaceAccessEnum,
  SpaceQuery,
  SpaceType,
  TenantRoleType,
} from "@type/graphql";

export const HomeSpace: TSpaceData = {
  _id: "home",
  name: "Space Hub",
  image: null,
  banner: "",
  slug: "home",
  spaceType: SpaceType.All,
  description: "",
  hubSettingInfo: {
    settings: {
      spaceAccess: SpaceAccessEnum.Private,
      participantAccess: {
        creatingRoom: TenantRoleType.Owner,
        invitingParticipants: TenantRoleType.Owner,
        libraryCollection: TenantRoleType.Owner,
        publishingPosts: TenantRoleType.Owner,
      },
      profileVisibility: {
        directMeet: false,
        directMessage: false,
        isTurnedOn: false,
        latestPostAndContent: false,
        location: false,
      },
    },
  },
  meetupSolutions: {
    broadCast: false,
    meet: false,
    meetings: false,
    webinars: false,
  },
};

const DefaultSpaceContext: TSpace = {
  id: "home",
  tenant: "",
  isHome: true,
  breadcrumbs: [],
  panel: {
    left: false,
    center: true,
    right: false,
  },
  space: HomeSpace,
};

interface ISpaceContext {
  state: TSpace;
  dispatch: React.Dispatch<TSpaceAction>;
}

export const SpaceContext = createContext<ISpaceContext>({
  state: DefaultSpaceContext,
  dispatch: () => {},
});

interface SpaceProviderProps {
  children: React.ReactNode;
  data: TSpaceData;
  params: Params;
}
const SpaceProvider = (props: SpaceProviderProps) => {
  const { children, params, data } = props;
  const { space, tenant } = params;

  const [state, dispatch] = useReducer(reducer, null, () => ({
    ...DefaultSpaceContext,
    id: space,
    isHome: space === "home",
    tenant,
    space: data,
  }));

  // Sync state when props change on client-side navigation between spaces
  useEffect(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        id: space,
        isHome: space === "home",
        tenant,
        space: data,
      },
    });
  }, [data, space, tenant]);

  return (
    <Fragment>
      <SpaceContext.Provider value={{ state: state, dispatch: () => {} }}>
        {children}
      </SpaceContext.Provider>
      <ProgressBar
        height="2px"
        color="var(--secondary)"
        options={{ showSpinner: false }}
        shallowRouting
      />
    </Fragment>
  );
};

export default SpaceProvider;

/**
 *
 * HOOK DECLARATION
 *
 **/

export const useSpace = () => {
  const { state } = useContext(SpaceContext);
  return state;
};

export const useSpaceDispatch = () => {
  const { dispatch } = useContext(SpaceContext);
  return dispatch;
};

/**
 *
 * REDUCER DECLARATION
 *
 **/

function reducer(state: TSpace, action: TSpaceAction) {
  const { type, payload } = action;

  switch (type) {
    case "TOGGLE_PANEL":
      return {
        ...state,
        panel: {
          ...state.panel,
          [payload]: !state.panel[payload],
        },
      };
    case "SET_SPACE":
      return {
        ...state,
        space: payload,
      };
    case "SET_SPACE_INFO":
      return {
        ...state,
        ...payload,
      };
  }
}

/**
 *
 * TYPESCRIPT DECLARATION
 *
 **/
type TSpaceData = SpaceQuery["getSpaceById"];
export interface TPanel {
  left?: boolean;
  center?: boolean;
  right?: boolean;
}
type TSpaceAction =
  | {
      type: "TOGGLE_PANEL";
      payload: keyof TPanel;
    }
  | {
      type: "SET_SPACE";
      payload: TSpaceData;
    }
  | {
      type: "SET_SPACE_INFO";
      payload: Partial<TSpace>;
    };

type TBreadcrumb = { label: string; url: string };

type TSpace = {
  tenant: string;
  id: string;
  isHome: boolean;
  breadcrumbs: TBreadcrumb[];
  panel: TPanel;
  space: TSpaceData;
};
