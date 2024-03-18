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
} from "@fortawesome/pro-light-svg-icons";
import routes from "routes";

export type TSpaceType = keyof typeof SETTINGS_MENU;
export type TLink = {
  link: string;
  title: string;
  icon: IconDefinition;
};

export const COMMON_SPACE_DETAILS_SETTINGS_MENU = [
  { link: routes.settings.community.profile, title: "Profile", icon: faChartColumn },
  { link: routes.settings.community.access, title: "Access", icon: faCircleUser },
  { link: routes.settings.community.participant, title: "Participant", icon: faCircleUser },
  { link: routes.settings.community.streams, title: "Streams", icon: faLayerGroup },
  { link: routes.settings.space.market, title: "Meetups", icon: faLayerGroup },
];

export const LIBRARY_MENU: TLink[] = [
  { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
  { link: routes.library.participants, title: "Participants", icon: faCircleUser },
  { link: routes.library.rooms, title: "Rooms", icon: faDoorClosed },
  { link: routes.library.saved, title: "Saved Items", icon: faThumbTack },
  { link: routes.library.mentions, title: "Mentions", icon: faAt },
  { link: routes.library.messages, title: "Direct Messages", icon: faMessageDots },
  { link: routes.library.apps, title: "Apps", icon: faRocket },
  { link: routes.library.files, title: "Files", icon: faLayerGroup },
  { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
];

export const SETTINGS_MENU = {
  space: [
    { link: routes.settings.space.dashboard, title: "Dashboard", icon: faChartColumn },
    { link: routes.settings.space.profile, title: "Profile", icon: faBuilding },
    { link: routes.settings.space.spaces, title: "Spaces", icon: faGrid2 },
    { link: routes.settings.space.participants, title: "Participants", icon: faCircleUser },
    { link: routes.settings.space.monetize, title: "Monetize", icon: faLayerGroup },
    { link: routes.settings.space.market, title: "Market", icon: faLayerGroup },
  ],
  community: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  event: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  provider: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  work: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
};
