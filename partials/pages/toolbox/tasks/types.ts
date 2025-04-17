import { GetStoriesQuery } from "@type/graphql";

export type TIconDictionary = {
  [key in string]: {
    label: string;
    icon: TFontawesomeIcon;
    color: string;
    description?: string;
  };
};

// export enum StoryTypeEnum {
//   THEME,
//   MEGA_DO,
//   PROJECT,
//   TODO,
// }

export enum EffortMethodEnum {
  DEGREE,
  T_SHIRT_SIZING,
  FIBONACCI,
}

export type TStory = GetStoriesQuery["getAllStories"]["stories"][number];
