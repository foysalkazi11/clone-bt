import {
  IconDefinition,
  faAt,
  faCameraWeb,
  faCircleUser,
  faDoorClosed,
  faFolderOpen,
  faLayerGroup,
  faMessageDots,
  faMessagePen,
  faRocket,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";

export type TLink = {
  link: string;
  title: string;
  icon: IconDefinition;
};

export const LIBRARY_MENU: TLink[] = [
  { link: "meetups", title: "Meetups", icon: faCameraWeb },
  { link: "participants", title: "Participants", icon: faCircleUser },
  { link: "rooms", title: "Rooms", icon: faDoorClosed },
  { link: "saved", title: "Saved Items", icon: faThumbTack },
  { link: "mentions", title: "Mentions", icon: faAt },
  { link: "messages", title: "Direct Messages", icon: faMessageDots },
  { link: "apps", title: "Apps", icon: faRocket },
  { link: "content", title: "Content", icon: faLayerGroup },
  { link: "blogs", title: "Blogs", icon: faMessagePen },
];

export const SETTINGS_MENU: TLink[] = [
  { link: "settings/access", title: "Space Access", icon: faFolderOpen },
  { link: "streams", title: "Streams", icon: faFolderOpen },
  { link: "meetups", title: "Meetups", icon: faCameraWeb },
  { link: "rooms", title: "Rooms", icon: faCircleUser },
  { link: "events", title: "Events", icon: faCircleUser },
];

export const GLOBAL_LIBRARY_MENU: TLink[] = [
  { link: "meetups", title: "Meetups", icon: faCameraWeb },
  { link: "participants", title: "Participants", icon: faCircleUser },
  { link: "saved", title: "Saved Items", icon: faThumbTack },
  { link: "mentions", title: "Mentions", icon: faAt },
  { link: "messages", title: "Direct Messages", icon: faMessageDots },
  { link: "apps", title: "Apps", icon: faRocket },
  { link: "content", title: "Content", icon: faLayerGroup },
];
