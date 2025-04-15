import {
  faBookBookmark,
  faCircleBookmark,
  faDumbbell,
  faLightbulbGear,
  faSunHaze,
} from "@fortawesome/pro-solid-svg-icons";
import { EffortMethodEnum, StoryTypeEnum } from "@type/graphql";

export const STORY_TYPE = {
  [StoryTypeEnum.Theme]: {
    icon: faSunHaze,
    color: "#EAB308",
    label: "Theme",
    slug: "theme",
    description:
      "Define your vision, mission and goals here. The theme will  ultimately guide your work and gives it meaning.",
  },
  [StoryTypeEnum.MegaDo]: {
    icon: faBookBookmark,
    color: "#759CE7",
    label: "Mega Do",
    slug: "mega-do",
    description:
      "Create a major initiative that connects goals to concreate projects and measurable outcomes. Summarize value of multiple related project.",
  },
  [StoryTypeEnum.Project]: {
    icon: faLightbulbGear,
    color: "#3B93C9",
    label: "Project",
    slug: "project",
    description:
      "Coordinate resources and effort toward a specific outcome. Organizes related tasks and tracks progress.",
  },
  [StoryTypeEnum.Todo]: {
    icon: faCircleBookmark,
    color: "#AA8AB8",
    label: "Todo",
    slug: "todo",
    description:
      "Frame stories from the perspective of what users want to do, so that actionable units of work can be generated in the form of Task.",
  },
} as const;

export const EFFORT_METHODS = {
  [EffortMethodEnum.Degree]: {
    icon: faDumbbell,
    color: "#FB8946",
    label: "Degree",
  },
  [EffortMethodEnum.TShirtSizing]: {
    icon: faDumbbell,
    color: "#FB8946",
    label: "T-Shirt Sizing",
  },
  [EffortMethodEnum.Fibonacci]: {
    icon: faDumbbell,
    color: "#FB8946",
    label: "Fibonacci sequence",
  },
};
