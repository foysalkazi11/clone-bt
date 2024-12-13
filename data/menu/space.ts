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
} from "@fortawesome/pro-light-svg-icons";
import { TLink } from "data/menu";
import routes from "routes";

export const SPACE_LIBRARY_MENU: TLink[] = [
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

export const ROOM_LIBRARY_MENU: TLink[] = [
  { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
  {
    link: routes.library.participants,
    title: "Participants",
    icon: faCircleUser,
  },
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
