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

export const PUBLIC_ROUTES = Object.freeze([routes.auth.login, routes.auth.signup, routes.auth.verification]);
