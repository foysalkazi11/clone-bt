import { icon } from "@fortawesome/fontawesome-svg-core";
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
  IconDefinition,
  faSquarePen,
  faCommentDots,
  faTableLayout,
  faSackDollar,
  faMegaphone,
  faBarsStaggered,
  faSquareUser,
  faUser,
} from "@fortawesome/pro-light-svg-icons";
import { SpaceType } from "@type/graphql";
import routes from "routes";

export type TSpaceType = keyof typeof SETTINGS_MENU;
export type TLink = {
  link: string;
  title: string;
  icon: IconDefinition | string;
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

export const COMMON_SPACE_DETAILS_SETTINGS_MENU = [
  {
    link: routes.settings.community.profile,
    title: "Profile",
    icon: "profile_single",
    size: 30,
  },
  // {
  //   link: routes.settings.community.access,
  //   title: "Access",
  //   icon: faCircleUser,
  // },
  {
    link: routes.settings.community.participant,
    title: "Participant",
    icon: faCircleUser,
  },
  {
    link: routes.settings.community.streams,
    title: "Streams",
    icon: faBarsStaggered,
  },
  { link: routes.settings.space.market, title: "Meetups", icon: faCameraWeb },
];

export const SETTINGS_MENU = {
  [SpaceType.All]: [
    {
      link: routes.settings.space.dashboard,
      title: "Dashboard",
      icon: faChartColumn,
    },
    {
      link: routes.settings.space.profile,
      title: "Profile",
      // icon: "profile_multiple",
      icon :  faUser,
      size: 30,
    },
    { link: routes.settings.space.spaces, title: "Spaces", icon: faGrid2 },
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
    icon: "profile_single",
    size: 30,
  },

  {
    link: routes.settings.room.participant,
    title: "Participant",
    icon: faCircleUser,
  },
];

// meetup menus
export const LIBRARY_MENU_FOR_MEETUP: TLink[] = [
  { link: routes.library_meetup.agenda, title: "Agenda", icon: faSquarePen },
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
  { link: routes.library_meetup.layout, title: "Layout", icon: faTableLayout },
  {
    link: routes.library_meetup.rooms,
    title: "Breakout Rooms",
    icon: faDoorClosed,
  },
  { link: routes.library_meetup.apps, title: "Apps", icon: faRocket },
  { link: routes.library_meetup.files, title: "Files", icon: faLayerGroup },
];

export const SETTINGS_MENU_FOR_MEETUP: TLink[] = [
  { link: routes.settings_meetup.mirror, title: "Mirror", icon: faSquarePen },
];

export const menuItemsData = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "Services",
    url: "/services",
    submenu: [
      {
        title: "Web Design",
        url: "web-design",
      },
      {
        title: "Web Development",
        url: "web-dev",
        submenu: [
          {
            title: "Frontend",
            url: "frontend",
          },
          {
            title: "Backend",
            submenu: [
              {
                title: "NodeJS",
                url: "node",
              },
              {
                title: "PHP",
                url: "php",
              },
            ],
          },
        ],
      },
      {
        title: "SEO",
        url: "seo",
      },
    ],
  },
  {
    title: "About",
    url: "/about",
  },
];
