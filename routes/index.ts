import {
  IconDefinition,
  faAt,
  faBuilding,
  faCameraWeb,
  faChartColumn,
  faCircleUser,
  faDoorClosed,
  faFolderOpen,
  faGrid2,
  faLayerGroup,
  faMessageDots,
  faMessagePen,
  faRocket,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";

const routes = Object.freeze({
  discovery: "/",
  auth: {
    login: "/login",
    signup: "/signup",
    verification: "/signup/verification",
  },
  library: {
    meetups: "meetups",
    rooms: "rooms",
    participants: "participants",
    saved: "saved",
    mentions: "mentions",
    messages: "messages",
    apps: "apps",
    files: "files",
    blogs: "blogs",
  },
  settings: {
    dashboard: "settings/dashboard",
    profile: "settings/profile",
    spaces: "settings/spaces",
    createSpace: "settings/spaces/create-space",
    participants: "settings/participants",
    monetize: "settings/monetize",
    market: "settings/market",
  },
  userProfile: "user/profile",
});

export type TLink = {
  link: string;
  title: string;
  icon: IconDefinition;
};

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

export const SETTINGS_MENU: TLink[] = [
  { link: routes.settings.dashboard, title: "Dashboard", icon: faChartColumn },
  { link: routes.settings.profile, title: "Profile", icon: faBuilding },
  { link: routes.settings.spaces, title: "Spaces", icon: faGrid2 },
  { link: routes.settings.participants, title: "Participants", icon: faCircleUser },
  { link: routes.settings.monetize, title: "Monetize", icon: faLayerGroup },
  { link: routes.settings.market, title: "Market", icon: faLayerGroup },
];

export const PUBLIC_ROUTES = Object.freeze([
  routes.auth.login,
  routes.auth.signup,
  routes.auth.verification,
  // routes.discovery,
]);

export default routes;
