import routes from "routes";
export interface MenuItem {
  link: string;
  title: string;
  icon: any;
  iconSolid?: any;
  submenu?: MenuItem[];
}

export const defaultMenuItems: MenuItem[] = [
  // { title: "Stream", link: routes.library.stream, icon: null },
  { title: "Shelves", link: routes.library.shelves, icon: null },
  { title: "Meetups", link: routes.library.meetups, icon: null },
  { title: "Participants", link: routes.library.participants, icon: null },
  { title: "Rooms", link: routes.library.rooms, icon: null },
  { title: "Direct Messages", link: routes.library.messages, icon: null },
  { title: "Direct Messages", link: "messages", icon: null },
  { title: "Apps", link: routes.library.apps, icon: null },
  { title: "Toolbox", link: routes.library.blogs, icon: null },
  {
    link: routes.settings.room.profile,
    title: "Profile",
    icon: null,
  },

  {
    link: routes.settings.room.participants,
    title: "Participant",
    icon: null,
  },
  {
    link: routes.settings.community.access,
    title: "Access",
    icon: null,
  },
  {
    link: routes.settings.space.dashboard,
    title: "Dashboard",
    icon: null,
  },
  {
    link: routes.settings.space.profile,
    title: "Profile",
    icon: null,
  },
  {
    link: routes.settings.space.spaces,
    title: "Spaces",
    icon: null,
  },
  {
    link: routes.settings.space.participants,
    title: "Participants",
    icon: null,
  },
  {
    link: routes.settings.space.monetize,
    title: "Monetize",
    icon: null,
  },
  {
    link: routes.settings.space.market,
    title: "Market",
    icon: null,
  },
  {
    link: routes.settings.space.blogs,
    title: "Blogs",
    icon: null,
  },
];

// Global auth pages that don't need access check
export const GLOBAL_AUTH_PAGES = [
  `/account`,
  `/account/join`,
  `/account/register`,
  `/account/verification`,
  `/integration/auth`,
];

// Global protected pages that don't need access check
export const GLOBAL_PROTECTED_PAGES = [
  "/account/dashboard",
  "/account/complete-profile",
  `/integration/notion`,
  `/integration/google-drive`,
  `/embed/blog`,
];

// Check if path is auth related
export const isAuthPath = (path: string, tenant: string) => {
  const authPaths = [
    `/${tenant}/login`,
    `/${tenant}/login/verification`,
    `/${tenant}/signup`,
    `/${tenant}/signup/verification`,
  ];
  return authPaths.includes(path);
};

// Check if path is public
export const isPublicPath = (
  path: string,
  tenant: string,
  space: string = "",
  meetupId: string = "",
  shelfId: string = "",
  mediaId: string = "",
) => {
  const publicPaths = [
    `/${tenant}`,
    `/${tenant}/user/invite`,
    `/${tenant}/user/invite/room`,
    `/${tenant}/user/invite/meetup`,
    `/${tenant}/user/invite/meetup/space`,
    `/${tenant}/user/invite/meetup/room`,
    `/${tenant}/user/invite/meetup/guest`,
    `/${tenant}/${space}/meetups/${meetupId}/stream`,
    `/${tenant}/${space}/meetups/${meetupId}/layout`,
    `/${tenant}/${space}/meetups/${meetupId}/mirror`,
    `/${tenant}/${space}/meetups/${meetupId}/shelves`,
    `/${tenant}/${space}/meetups/${meetupId}/archive`,
    `/${tenant}/${space}/meetups/${meetupId}/shelves/${shelfId}/media/${mediaId}`,
  ];
  // Event landing pages are public
  const isEventPath = path.startsWith(`/${tenant}/event/`);

  return (
    GLOBAL_AUTH_PAGES.includes(path) ||
    isAuthPath(path, tenant) ||
    publicPaths.includes(path) ||
    isEventPath
  );
};
