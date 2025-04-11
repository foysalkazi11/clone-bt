import {
  faBookBookmark,
  faCircleBookmark,
  faLightbulbGear,
  faSunHaze,
} from "@fortawesome/pro-solid-svg-icons";
import { StoryTypeEnum, TIconDictionary } from "../types";

export const STORY_TYPE = {
  [StoryTypeEnum.THEME]: {
    icon: faSunHaze,
    color: "#EAB308",
    label: "Theme",
    slug: "theme",
    description:
      "Define your vision, mission and goals here. The theme will  ultimately guide your work and gives it meaning.",
  },
  [StoryTypeEnum.MEGA_DO]: {
    icon: faBookBookmark,
    color: "#759CE7",
    label: "Mega Do",
    slug: "mega-do",
    description:
      "Create a major initiative that connects goals to concreate projects and measurable outcomes. Summarize value of multiple related project.",
  },
  [StoryTypeEnum.PROJECT]: {
    icon: faLightbulbGear,
    color: "#3B93C9",
    label: "Project",
    slug: "project",
    description:
      "Coordinate resources and effort toward a specific outcome. Organizes related tasks and tracks progress.",
  },
  [StoryTypeEnum.TODO]: {
    icon: faCircleBookmark,
    color: "#AA8AB8",
    label: "Todo",
    slug: "todo",
    description:
      "Frame stories from the perspective of what users want to do, so that actionable units of work can be generated in the form of Task.",
  },
} as const;
