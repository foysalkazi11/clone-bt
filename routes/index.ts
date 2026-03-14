const routes = Object.freeze({
  discovery: "/",
  account: {
    dashboard: "/account/dashboard",
    register: "/account/register",
    join: "/account/join",
    verification: "/account/verification",
    completeProfile: "/account/complete-profile",
  },
  hub: `home/stream`,
  auth: {
    login: "/login",
    signup: "/signup",
    verification: "/signup/verification",
  },
  library: {
    stream: "stream",
    shelves: "shelves",
    meetups: "meetups",
    rooms: "rooms",
    participants: "participants",
    saved: "saved",
    mentions: "mentions",
    messages: "messages",
    apps: "apps",
    contents: "contents",
    blogs: "toolbox/posts",
    tasks: "toolbox/tasks",
    canvas: "toolbox/canvas",
  },
  library_meetup: {
    shelves: "archive",
    agenda: "agenda",
    stream: "stream",
    participants: "participants",
    saved: "saved",
    layout: "layout",
    rooms: "breakout-rooms",
    apps: "apps",
    files: "files",
    contents: "contents",
  },
  settings_meetup: {
    mirror: "mirror",
  },
  settings: {
    space: {
      dashboard: "settings/dashboard",
      profile: "settings/profile",
      tenant: "settings/tenant",
      spaces: "settings/spaces",
      createSpace: "settings/spaces/create-space",
      participants: "settings/participants",
      monetize: "settings/monetize",
      market: "settings/market",
      events: "settings/events",
      users: "settings/users",
      invited: "settings/invited",
      blogs: "settings/blogs",
    },
    community: {
      profile: "settings/space-profile",
      access: "settings/access",
      participants: "settings/participants",
      streams: "settings/streams",
      meetups: "settings/meetups",
    },
    room: {
      profile: "settings/room-profile",
      access: "settings/room-access",
      participants: "settings/participants",
      streams: "settings/room-streams",
    },
  },
  userProfile: "user/profile",
});

export default routes;

export const PUBLIC_ROUTES = Object.freeze([
  routes.auth.login,
  routes.auth.signup,
  routes.auth.verification,
]);
