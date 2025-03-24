import {
  faLayerGroup,
  faHardDrive,
  faLineColumns,
  faSquareKanban,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faLayerGroup as faLayerGroupSolid,
  faHardDrive as faHardDriveSolid,
  faLineColumns as faLineColumnsSolid,
  faSquareKanban as faMessagesSolid,
} from "@fortawesome/pro-solid-svg-icons";

const CATEGORIES = [
  {
    title: "Kanban",
    icon: faSquareKanban,
    active: faMessagesSolid,
    path: "kanban",
  },
  {
    title: "To Do List",
    icon: faLineColumns,
    active: faLineColumnsSolid,
    path: "issues",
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
