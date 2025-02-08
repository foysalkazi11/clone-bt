import { icon, IconDefinition } from "@fortawesome/fontawesome-svg-core";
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
  faSquareUser,
  faUser,
  faLockKeyhole,
} from "@fortawesome/pro-light-svg-icons";
import { SpaceType } from "@type/graphql";
import routes from "routes";
import {
  faMirror,
  faSpacesOpen,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faBlog } from "@fortawesome/pro-regular-svg-icons";

export type TSpaceType = keyof typeof SPACE_SETTINGS_MENU;
export type TLink = {
  link: string;
  title: string;
  icon: TFontawesomeIcon;
  size?: number;
};

export const LIBRARY_MENU: TLink[] = [
  { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
  {
    link: routes.library.participants,
    title: "Participants",
    icon: faCircleUser,
  },
  { link: routes.library.rooms, title: "Rooms", icon: faDoorClosed },
  { link: routes.library.saved, title: "Saved Items", icon: faThumbTack },
  { link: routes.library.mentions, title: "Mentions", icon: faAt },
  {
    link: routes.library.messages,
    title: "Direct Messages",
    icon: faMessageDots,
  },
  { link: routes.library.apps, title: "Apps", icon: faRocket },
  { link: routes.library.contents, title: "Content", icon: faLayerGroup },
  { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
];

const COMMON_SPACE_DETAILS_SETTINGS_MENU = [
  {
    link: routes.settings.space.dashboard,
    title: "Dashboard",
    icon: faChartColumn,
  },
  {
    link: routes.settings.community.profile,
    title: "Profile",
    icon: faBuilding,
    size: 30,
  },
  {
    link: routes.settings.community.participants,
    title: "Participant",
    icon: faCircleUser,
  },
  {
    link: routes.settings.community.access,
    title: "Access",
    icon: faLockKeyhole,
  },
  {
    link: routes.settings.space.monetize,
    title: "Monetize",
    icon: faSackDollar,
  },
  { link: routes.settings.space.market, title: "Market", icon: faMegaphone },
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
      icon: faChartColumn,
    },
    {
      link: routes.settings.space.profile,
      title: "Profile",
      icon: faBuilding,
      size: 30,
    },
    { link: routes.settings.space.spaces, title: "Spaces", icon: faSpacesOpen },
    {
      link: routes.settings.space.participants,
      title: "Participants",
      icon: faCircleUser,
    },
    {
      link: routes.settings.space.monetize,
      title: "Monetize",
      icon: faSackDollar,
    },
    { link: routes.settings.space.market, title: "Market", icon: faMegaphone },
    {
      link: routes.settings.space.blogs,
      title: "Blogs",
      icon: faBlog,
    },
  ],
  [SpaceType.Community]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Event]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Provider]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Work]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
};

export const ROOM_SETTINGS_MENU = [
  {
    link: routes.settings.room.profile,
    title: "Profile",
    icon: faBuilding,
    size: 30,
  },

  {
    link: routes.settings.room.participants,
    title: "Participant",
    icon: faCircleUser,
  },
  {
    link: routes.settings.community.access,
    title: "Access",
    icon: faLockKeyhole,
  },
];

// meetup menus
export const LIBRARY_MENU_FOR_MEET_NOW: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  {
    link: routes.library_meetup.stream,
    title: "Stream",
    icon: faCommentDots,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUser,
  },
  {
    link: routes.library_meetup.saved,
    title: "Saved Items",
    icon: faThumbTack,
  },
  { link: routes.library.mentions, title: "Mentions", icon: faAt },
  // {
  //   link: routes.library.messages,
  //   title: "Direct Messages",
  //   icon: faMessageDots,
  // },

  // {
  //   link: routes.library_meetup.rooms,
  //   title: "Breakout Rooms",
  //   icon: faDoorClosed,
  // },
  { link: routes.library_meetup.apps, title: "Apps", icon: faRocket },
  {
    link: routes.library_meetup.contents,
    title: "Contents",
    icon: faLayerGroup,
  },
  { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
  { link: routes.library_meetup.layout, title: "Layout", icon: faTableLayout },
];
export const LIBRARY_MENU_FOR_MEETING: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  {
    link: routes.library_meetup.stream,
    title: "Stream",
    icon: faCommentDots,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUser,
  },
  {
    link: routes.library_meetup.saved,
    title: "Saved Items",
    icon: faThumbTack,
  },
  // { link: routes.library.mentions, title: "Mentions", icon: faAt },
  // {
  //   link: routes.library.messages,
  //   title: "Direct Messages",
  //   icon: faMessageDots,
  // },
  { link: routes.library_meetup.apps, title: "Apps", icon: faRocket },
  {
    link: routes.library_meetup.rooms,
    title: "Breakout Rooms",
    icon: faDoorClosed,
  },
  // { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
  { link: routes.library_meetup.layout, title: "Layout", icon: faTableLayout },
  {
    link: routes.library_meetup.contents,
    title: "Contents",
    icon: faLayerGroup,
  },
];
// meetup menus
export const LIBRARY_MENU_FOR_MEET: TLink[] = [
  // { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
  {
    link: routes.library_meetup.stream,
    title: "Stream",
    icon: faCommentDots,
  },
  {
    link: routes.library_meetup.participants,
    title: "Participants",
    icon: faCircleUser,
  },
  {
    link: routes.library_meetup.saved,
    title: "Saved Items",
    icon: faThumbTack,
  },

  // {
  //   link: routes.library_meetup.rooms,
  //   title: "Breakout Rooms",
  //   icon: faDoorClosed,
  // },
  { link: routes.library_meetup.apps, title: "Apps", icon: faRocket },
  {
    link: routes.library_meetup.contents,
    title: "Contents",
    icon: faLayerGroup,
  },
  { link: routes.library_meetup.layout, title: "Layout", icon: faTableLayout },
];

export const SETTINGS_MENU_FOR_MEETUP: TLink[] = [
  { link: routes.settings_meetup.mirror, title: "Mirror", icon: faMirror },
  // {
  //   link: routes.settings.community.access,
  //   title: "Access",
  //   icon: faLockKeyhole,
  // },
];
