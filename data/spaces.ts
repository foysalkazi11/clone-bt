import { faBriefcase, faCalendarDay, faHome, faUser, faUsers } from "@fortawesome/pro-light-svg-icons";
import { SpaceType } from "@type/graphql";

export const SPACE_TYPE: Option[] = [
  {
    id: "Provider",
    value: SpaceType.Provider,
  },
  {
    id: "Work",
    value: SpaceType.Work,
  },
  {
    id: "Community",
    value: SpaceType.Community,
  },
  {
    id: "Event",
    value: SpaceType.Event,
  },
];

export const SPACE_ICON = {
  space: faHome,
  [SpaceType.All]: faHome,
  [SpaceType.Community]: faUsers,
  [SpaceType.Event]: faCalendarDay,
  [SpaceType.Work]: faBriefcase,
  [SpaceType.Provider]: faUser,
};
