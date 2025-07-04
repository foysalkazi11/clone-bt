import {
  faCircleExclamation,
  faTriangleExclamation,
} from "@fortawesome/pro-solid-svg-icons";
import { TaskLevelEnum, TaskTypeEnum } from "@type/graphql";

export const TASK_TYPES = {
  [TaskTypeEnum.Task]: {
    icon: faCircleExclamation,
    color: "#EF4444",
    label: "Task",
  },
  [TaskTypeEnum.Story]: {
    icon: faTriangleExclamation,
    color: "#EF4444",
    label: "Story",
  },
  [TaskTypeEnum.Epic]: {
    icon: faCircleExclamation,
    color: "#3B93C9",
    label: "Epic",
  },
  [TaskTypeEnum.Subtask]: {
    icon: faCircleExclamation,
    color: "#3B93C9",
    label: "Subtask",
  },
};
