import {
  faLayerGroup,
  faHardDrive,
  faArrowProgress,
  faLoader,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faLayerGroup as faLayerGroupSolid,
  faHardDrive as faHardDriveSolid,
  faArrowProgress as faArrowProgressSolid,
  faLoader as faLoaderSolid,
} from "@fortawesome/pro-solid-svg-icons";

const CATEGORIES = [
  {
    title: "WIP",
    icon: faLoader,
    active: faLoaderSolid,
    path: "work-in-progress",
  },
  {
    title: "Backlog",
    icon: faHardDrive,
    active: faHardDriveSolid,
    path: "backlog",
  },
  {
    title: "Reports",
    icon: faLayerGroup,
    active: faLayerGroupSolid,
    path: "reports",
  },
];

export default CATEGORIES;
