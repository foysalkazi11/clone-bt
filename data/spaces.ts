import { faBriefcase, faCalendarDay, faUser, faUsers } from "@fortawesome/pro-light-svg-icons";
import { SpaceType } from "@type/graphql";

export const SPACE_TYPE: Option[] = [
  {
    id: "Community",
    value: SpaceType.Community,
  },
  {
    id: "Event",
    value: SpaceType.Event,
  },
  {
    id: "Work",
    value: SpaceType.Work,
  },
  {
    id: "Provider",
    value: SpaceType.Provider,
  },
  {
    id: "All",
    value: SpaceType.All,
  },
];

export const SPACE_ICON = {
  [SpaceType.All]: faUsers,
  [SpaceType.Community]: faUsers,
  [SpaceType.Event]: faCalendarDay,
  [SpaceType.Work]: faBriefcase,
  [SpaceType.Provider]: faUser,
  [SpaceType.All]: faUsers,
};
