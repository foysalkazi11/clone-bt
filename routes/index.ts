import {
  IconDefinition,
  faAt,
  faBuilding,
  faCameraWeb,
  faChartColumn,
  faCircleUser,
  faDoorClosed,
  faGrid2,
  faLayerGroup,
  faMessageDots,
  faMessagePen,
  faRocket,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";

const routes = Object.freeze({
  discovery: "/",
  hub: `/space/home/meetups`,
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
    space: {
      dashboard: "settings/dashboard",
      profile: "settings/profile",
      spaces: "settings/spaces",
      createSpace: "settings/spaces/create-space",
      participants: "settings/participants",
      monetize: "settings/monetize",
      market: "settings/meetups",
    },
    community: {
      profile: "settings/space-profile",
      access: "settings/access",
      participant: "settings/participant",
      streams: "settings/streams",
    },
  },
  userProfile: "user/profile",
});

export default routes;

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

export type TSpaceType = keyof typeof SETTINGS_MENU;
export const SETTINGS_MENU = {
  space: [
    { link: routes.settings.space.dashboard, title: "Dashboard", icon: faChartColumn },
    { link: routes.settings.space.profile, title: "Profile", icon: faBuilding },
    { link: routes.settings.space.spaces, title: "Spaces", icon: faGrid2 },
    { link: routes.settings.space.participants, title: "Participants", icon: faCircleUser },
    { link: routes.settings.space.monetize, title: "Monetize", icon: faLayerGroup },
    { link: routes.settings.space.market, title: "Market", icon: faLayerGroup },
  ],
  community: [
    { link: routes.settings.community.profile, title: "Profile", icon: faChartColumn },
    { link: routes.settings.community.access, title: "Access", icon: faCircleUser },
    { link: routes.settings.community.participant, title: "Participant", icon: faCircleUser },
    { link: routes.settings.community.streams, title: "Streams", icon: faLayerGroup },
    { link: routes.settings.space.market, title: "Meetups", icon: faLayerGroup },
  ],
};

export const PUBLIC_ROUTES = Object.freeze([routes.auth.login, routes.auth.signup, routes.auth.verification]);
