import {
  faBatteryEmpty,
  faBatteryFull,
  faBatteryHalf,
  faBook,
  faBookmark,
  faBug,
  faCheckCircle,
  faCheckSquare,
  faCircleExclamation,
  faClipboard,
  faCogs,
  faDiamond,
  faDiamondExclamation,
  faExclamationTriangle,
  faGauge,
  faGaugeHigh,
  faGaugeLow,
  faSun,
  faTriangleExclamation,
} from "@fortawesome/pro-solid-svg-icons";
import { IssueEnum, TaskLevelEnum } from "@type/graphql";

type Dictionary = {
  [key in string]: {
    label: string;
    icon: TFontawesomeIcon;
    color: string;
  };
};

export const PRIORITY_LEVELS: Dictionary = {
  [TaskLevelEnum.High]: {
    icon: faDiamondExclamation,
    color: "#EF4444",
    label: "High",
  },
  [TaskLevelEnum.Medium]: {
    icon: faTriangleExclamation,
    color: "#EF4444",
    label: "Medium",
  },
  [TaskLevelEnum.Low]: {
    icon: faCircleExclamation,
    color: "#3B93C9",
    label: "Low",
  },
};

export const ENERGY_LEVELS: Dictionary = {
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

export const ISSUE_TYPES: Dictionary = {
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
  [IssueEnum.Todo]: {
    label: "Todo",
    icon: faCheckCircle,
    color: "#57B3A8",
  },
};

export const EFFORT: Dictionary = {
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
