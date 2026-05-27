import { icon, IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCameraWeb as faCameraWebLight,
  faCircleUser as faCircleUserLight,
  faDoorClosed as faDoorClosedLight,
  faThumbTack as faThumbTackLight,
  faAt as faAtLight,
  faMessageDots as faMessageDotsLight,
  faRocket as faRocketLight,
  faLayerGroup as faLayerGroupLight,
  faMessagePen as faMessagePenLight,
  faBuilding as faBuildingLight,
  faChartColumn as faChartColumnLight,
  faGrid2 as faGrid2Light,
  faSquarePen as faSquarePenLight,
  faCommentDots as faCommentDotsLight,
  faTableLayout as faTableLayoutLight,
  faSackDollar as faSackDollarLight,
  faMegaphone as faMegaphoneLight,
  faBarsStaggered as faBarsStaggeredLight,
  faBlog as faBlogLight,
  faMessages as faMessagesLight,
  faLockKeyhole as faLockKeyholeLight,
  faFolders as faFoldersLight,
  faListCheck,
  faChalkboard,
  faNotes,
  faPenToSquare,
  faToolbox,
  faImages as faImagesLight,
  faClipboardCheck as faClipboardCheckLight,
  faBagShopping as faBagShoppingLight,
  faStar as faStarLight,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCameraWeb,
  faCircleUser,
  faDoorClosed,
  faThumbTack,
  faAt,
  faMessageDots,
  faRocket,
  faLayerGroup,
  faMessagePen,
  faBuilding,
  faChartColumn,
  faGrid2,
  faSquarePen,
  faCommentDots,
  faTableLayout,
  faSackDollar,
  faMegaphone,
  faBarsStaggered,
  faBlog,
  faMessages,
  faLockKeyhole,
  faFolder,
  faImages,
  faGift,
  faClipboardCheck,
  faDoorOpen,
  faBagShopping,
  faStar,
} from "@fortawesome/pro-solid-svg-icons";
import { SpaceType } from "@type/graphql";
import routes from "routes";
import {
  faMirror,
  faSpacesOpen,
  faBtHub,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faCommentLines } from "@fortawesome/pro-solid-svg-icons";

export type TSpaceType = keyof typeof SPACE_SETTINGS_MENU;
export type TLink = {
  link: string;
  title: string;
  icon: TFontawesomeIcon;
  iconSolid?: TFontawesomeIcon;
  size?: number;
  isPrivate?: boolean;
  submenu?: TLink[];
};

export type TLibrarySection = {
  section: string;
  items: TLink[];
};

const streamMenu = {
  link: routes.library_meetup.stream,
  title: "Stream",
  icon: faCommentDotsLight,
  iconSolid: faCommentDots,
  submenu: [
    {
      link: routes.library_meetup.saved,
      title: "Saved Items",
      icon: faThumbTackLight,
      iconSolid: faThumbTack,
    },
    {
      link: routes.library.mentions,
      title: "Mentions",
      icon: faAtLight,
      iconSolid: faAt,
    },
    {
      link: routes.library_meetup.contents,
      title: "Contents",
      icon: faLayerGroupLight,
      iconSolid: faLayerGroup,
    },
  ],
};

const toolBoxMenu = {
  link: routes.library.stream,
  title: "Toolbox",
  icon: faToolbox,
  submenu: [
    {
      link: routes.library.blogs,
      title: "Posts",
      icon: faPenToSquare,
    },
    {
      link: ``,
      title: "Notes",
      icon: faNotes,
    },
    {
      link: ``,
      title: "Canvas",
      icon: faChalkboard,
    },
    {
      link: ``,
      title: "Task",
      icon: faListCheck,
    },
  ],
};

export const LIBRARY_MENU: TLink[] = [
  {
    link: routes.library.meetups,
    title: "Meetups",
    icon: faCameraWebLight,
    iconSolid: faCameraWeb,
  },
  {
    link: routes.library.participants,
    title: "Participants",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },
  {
    link: routes.library.rooms,
    title: "Rooms",
    icon: faDoorClosedLight,
    iconSolid: faDoorClosed,
  },
  {
    link: routes.library.messages,
    title: "Direct Messages",
    icon: faMessageDotsLight,
    iconSolid: faMessageDots,
  },
  {
    link: routes.library.apps,
    title: "Apps",
    icon: faRocketLight,
    iconSolid: faRocket,
  },
  {
    link: routes.library.blogs,
    title: "Blogs",
    icon: faMessagePenLight,
    iconSolid: faMessagePen,
  },
  {
    link: routes.library.shop,
    title: "Shop",
    icon: faBagShoppingLight,
    iconSolid: faBagShopping,
  },
];

const COMMON_SPACE_DETAILS_SETTINGS_MENU = [
  {
    link: routes.settings.space.dashboard,
    title: "Dashboard",
    icon: faChartColumnLight,
    iconSolid: faChartColumn,
  },
  {
    link: routes.settings.community.profile,
    title: "Profile",
    icon: faBuildingLight,
    iconSolid: faBuilding,
    size: 30,
  },
  {
    link: routes.settings.community.participants,
    title: "Participant",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },
  {
    link: routes.settings.community.access,
    title: "Access",
    icon: faLockKeyholeLight,
    iconSolid: faLockKeyhole,
  },
  {
    link: routes.settings.space.monetize,
    title: "Monetize",
    icon: faSackDollarLight,
    iconSolid: faSackDollar,
  },
  {
    link: routes.settings.space.shop,
    title: "Shop",
    icon: faBagShoppingLight,
    iconSolid: faBagShopping,
  },
  {
    link: routes.settings.space.market,
    title: "Market",
    icon: faMegaphoneLight,
    iconSolid: faMegaphone,
  },
  {
    link: routes.settings.space.featuredCards,
    title: "Featured Cards",
    icon: faStarLight,
    iconSolid: faStar,
  },
  // {
  //   link: routes.settings.community.streams,
  //   title: "Streams",
  //   icon: faBarsStaggered,
  // },
  // {
  //   link: routes.settings.community.meetups,
  //   title: "Meetups",
  //   icon: faCameraWeb,
  // },
];

export const SPACE_SETTINGS_MENU = {
  [SpaceType.All]: [
    {
      link: routes.settings.space.dashboard,
      title: "Dashboard",
      icon: faChartColumnLight,
      iconSolid: faChartColumn,
    },
    // {
    //   link: routes.settings.space.profile,
    //   title: "Profile",
    //   icon: faBuildingLight,
    //   iconSolid: faBuilding,
    //   size: 30,
    // },
    {
      link: routes.settings.space.tenant,
      title: "Tenant",
      icon: faBuildingLight,
      iconSolid: faBuilding,
      size: 30,
    },
    {
      link: routes.settings.space.spaces,
      title: "Spaces",
      icon: faSpacesOpen,
      iconSolid: faSpacesOpen,
    },
    {
      link: routes.settings.space.participants,
      title: "Participants",
      icon: faCircleUserLight,
      iconSolid: faCircleUser,
    },
    {
      link: routes.settings.space.monetize,
      title: "Monetize",
      icon: faSackDollarLight,
      iconSolid: faSackDollar,
    },
    {
      link: routes.settings.space.shop,
      title: "Shop",
      icon: faBagShoppingLight,
      iconSolid: faBagShopping,
    },
    {
      link: routes.settings.space.market,
      title: "Market",
      icon: faMegaphoneLight,
      iconSolid: faMegaphone,
    },
    {
      link: routes.settings.space.blogs,
      title: "Blogs",
      icon: faBlogLight,
      iconSolid: faBlog,
    },
  ],
  [SpaceType.Community]: [
    ...COMMON_SPACE_DETAILS_SETTINGS_MENU,
    {
      link: routes.settings.space.events,
      title: "Events",
      icon: faClipboardCheckLight,
      iconSolid: faClipboardCheck,
    },
  ],
  [SpaceType.Event]: [
    ...COMMON_SPACE_DETAILS_SETTINGS_MENU,
    {
      link: routes.settings.space.events,
      title: "Events",
      icon: faClipboardCheckLight,
      iconSolid: faClipboardCheck,
    },
  ],
  [SpaceType.Provider]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Work]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
};

export const ROOM_SETTINGS_MENU = [
  {
    link: routes.settings.room.profile,
    title: "Profile",
    icon: faBuildingLight,
    iconSolid: faBuilding,
    size: 30,
  },

  {
    link: routes.settings.room.participants,
    title: "Participant",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },
  {
    link: routes.settings.community.access,
    title: "Access",
    icon: faLockKeyholeLight,
    iconSolid: faLockKeyhole,
  },
];

// meetup menus
export const LIBRARY_MENU_FOR_MEET_NOW: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  streamMenu,
  {
    link: routes.library_meetup.shelves,
    title: "Shelves",
    icon: faFoldersLight,
    iconSolid: faFolder,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },

  {
    link: routes.library_meetup.apps,
    title: "Apps",
    icon: faRocketLight,
    iconSolid: faRocket,
  },

  // {
  //   link: routes.library.blogs,
  //   title: "Blogs",
  //   icon: faMessagePenLight,
  //   iconSolid: faMessagePen,
  // },
  {
    link: routes.library_meetup.layout,
    title: "Layout",
    icon: faTableLayoutLight,
    iconSolid: faTableLayout,
  },
  toolBoxMenu,
];
export const LIBRARY_MENU_FOR_MEETING: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  streamMenu,
  {
    link: routes.library_meetup.shelves,
    title: "Shelves",
    icon: faFoldersLight,
    iconSolid: faFolder,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },
  {
    link: routes.library_meetup.apps,
    title: "Apps",
    icon: faRocketLight,
    iconSolid: faRocket,
  },
  // {
  //   link: routes.library_meetup.rooms,
  //   title: "Breakout Rooms",
  //   icon: faDoorClosedLight,
  //   iconSolid: faDoorClosed,
  // },
  // { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
  {
    link: routes.library_meetup.layout,
    title: "Layout",
    icon: faTableLayoutLight,
    iconSolid: faTableLayout,
  },

  toolBoxMenu,
];
// meetup menus
export const LIBRARY_MENU_FOR_MEET: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  streamMenu,
  {
    link: routes.library_meetup.shelves,
    title: "Shelves",
    icon: faFoldersLight,
    iconSolid: faFolder,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUserLight,
    iconSolid: faCircleUser,
  },

  // {
  //   link: routes.library_meetup.rooms,
  //   title: "Breakout Rooms",
  //   icon: faDoorClosed,
  // },
  {
    link: routes.library_meetup.apps,
    title: "Apps",
    icon: faRocketLight,
    iconSolid: faRocket,
  },
  {
    link: routes.library_meetup.layout,
    title: "Layout",
    icon: faTableLayoutLight,
    iconSolid: faTableLayout,
  },
  toolBoxMenu,
];

export const SETTINGS_MENU_FOR_MEETUP: TLink[] = [
  {
    link: routes.settings_meetup.mirror,
    title: "Mirror",
    icon: faMirror,
    iconSolid: faMirror,
  },
  // {
  //   link: routes.settings.community.access,
  //   title: "Access",
  //   icon: faLockKeyhole,
  // },
];
export const LIBRARY_MENU_FOR_MEETING_FOR_GUEST: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  streamMenu,
  {
    link: routes.library_meetup.shelves,
    title: "Shelves",
    icon: faFoldersLight,
    iconSolid: faFolder,
  },
];

// Community Space Library Menu (sectioned)
export const COMMUNITY_LIBRARY_MENU: TLibrarySection[] = [
  {
    section: "",
    items: [
      {
        link: routes.library.hub,
        title: "Hub",
        icon: faBtHub,
        iconSolid: faBtHub,
      },
      {
        link: routes.library.stream,
        title: "Stream",
        icon: faMessagesLight,
        iconSolid: faMessages,
      },
      {
        link: routes.library.messages,
        title: "Direct Messages",
        icon: faMessageDotsLight,
        iconSolid: faMessageDots,
      },
      {
        link: routes.library.meetups,
        title: "Meetups",
        icon: faCameraWebLight,
        iconSolid: faCameraWeb,
      },
      {
        link: routes.library.participants,
        title: "Participants",
        icon: faCircleUserLight,
        iconSolid: faCircleUser,
      },
      {
        link: routes.library.shelves,
        title: "Shelves",
        icon: faFoldersLight,
        iconSolid: faFolder,
      },
      {
        link: routes.library.rooms,
        title: "Rooms",
        icon: faDoorClosedLight,
        iconSolid: faDoorOpen,
      },
    ],
  },
  {
    section: "Apps",
    items: [
      {
        link: routes.library.shop,
        title: "Shop",
        icon: faBagShoppingLight,
        iconSolid: faBagShopping,
      },
      {
        link: routes.library.album,
        title: "Photos",
        icon: faImagesLight,
        iconSolid: faImages,
      },
      {
        link: "rsvp",
        title: "RSVP",
        icon: faClipboardCheckLight,
        iconSolid: faClipboardCheck,
      },
    ],
  },
];
