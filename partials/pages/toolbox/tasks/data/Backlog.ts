import {
  faBatteryEmpty,
  faBatteryFull,
  faBatteryHalf,
  faBook,
  faBookmark,
  faBug,
  faCheckCircle,
  faCheckSquare,
  faClipboard,
  faCogs,
  faDiamond,
  faDiamondExclamation,
  faExclamationTriangle,
  faGauge,
  faGaugeHigh,
  faGaugeLow,
  faSun,
} from "@fortawesome/pro-solid-svg-icons";
import { IssueEnum, TaskLevelEnum } from "@type/graphql";

export const PRIORITY_LEVELS = {
  [TaskLevelEnum.High]: {
    icon: faDiamondExclamation,
    color: "#1223",
    label: "High",
  },
  [TaskLevelEnum.Medium]: {
    icon: faDiamond,
    color: "#1223",
    label: "Medium",
  },
  [TaskLevelEnum.Low]: {
    icon: faDiamond,
    color: "#1223",
    label: "Low",
  },
};

export const ENERGY_LEVELS = {
  [TaskLevelEnum.High]: {
    icon: faBatteryFull,
    color: "#FF0000",
    label: "High",
  },
  [TaskLevelEnum.Medium]: {
    icon: faBatteryHalf,
    color: "#FFD700",
    label: "Medium",
  },
  [TaskLevelEnum.Low]: {
    icon: faBatteryEmpty,
    color: "#1E90FF",
    label: "Low",
  },
};

export const ISSUE_TYPES = {
  [IssueEnum.Bug]: {
    icon: faBug,
    color: "#FF0000",
    label: "Bug",
  },
  [IssueEnum.Task]: {
    icon: faCheckSquare,
    color: "#6495ED",
    label: "Task",
  },
  [IssueEnum.Subtask]: {
    icon: faCheckCircle,
    color: "#20B2AA",
    label: "Subtask",
  },
  // [IssueEnum.Todo]: {
  //   icon: faBookmark,
  //   color: "",
  //   label: "To-do",
  // },
};

export const EFFORT = {
  [TaskLevelEnum.High]: {
    icon: faGaugeHigh,
    color: "#FF0000",
    label: "High Difficult",
  },
  [TaskLevelEnum.Medium]: {
    icon: faGauge,
    color: "#FFD700",
    label: "Medium Moderate",
  },
  [TaskLevelEnum.Low]: {
    icon: faGaugeLow,
    color: "#1E90FF",
    label: "Low Easy",
  },
};

// const STORY_SPACES = {
//   [StorySpaceEnum.Theme]: {
//     icon: faSun,
//     color: "#FFD700",
//     label: "Theme",
//   },
//   [StorySpaceEnum.MegaDo]: {
//     icon: faBook,
//     color: "#6495ED",
//     label: "Mega Do",
//   },
//   [StorySpaceEnum.Project]: {
//     icon: faCogs,
//     color: "#20B2AA",
//     label: "Project",
//   },
//   [StorySpaceEnum.Task]: {
//     icon: faClipboard,
//     color: "#9370DB",
//     label: "Task",
//   },
// };
