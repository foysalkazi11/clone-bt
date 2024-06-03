import { SpaceQuery, SpaceType } from "@type/graphql";

type TBreadcrumb = { label: string; url: string };
type TSpaceData = SpaceQuery["getSpaceById"];

export interface TPanel {
  left?: boolean;
  center?: boolean;
  right?: boolean;
}

export type TSpaceAction =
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

export type TSpace = {
  tenant: string;
  id: string;
  isHome: boolean;
  breadcrumbs: TBreadcrumb[];
  panel: TPanel;
  space: TSpaceData;
};

export function reducer(state: TSpace, action: TSpaceAction) {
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

// console.log("CURRENT SERVER" + process.env.NODE_ENV);

const windowObj = process.env.NODE_ENV === "development" ? { matchMedia: () => ({ matches: true }) } : window;
export const DefaultSpace: TSpace = {
  id: "home",
  tenant: "",
  isHome: true,
  breadcrumbs: [],
  panel: {
    left: windowObj?.matchMedia("(min-width: 768px)").matches,
    center: true,
    right: windowObj?.matchMedia("(min-width: 768px)").matches,
  },
  space: {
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
};
