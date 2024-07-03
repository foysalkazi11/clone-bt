import {
  faBriefcase,
  faCalendarDay,
  faHome,
  faUser,
  faUsers,
} from "@fortawesome/pro-light-svg-icons";
import { SpaceType } from "@type/graphql";
import {
  faBtHub,
  faBtSpace,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";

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
export const SPACE_VISIBILITY: Option[] = [
  {
    id: "Open",
    value: "OPEN",
  },
  {
    id: "Private",
    value: "PRIVATE",
  },
  {
    id: "Secret",
    value: "SECRET",
  },
];

export const SPACE_ICON: { [key: string]: any } = {
  SPACE: faBtSpace,
  [SpaceType.All]: faBtSpace,
  [SpaceType.Community]: faUsers,
  [SpaceType.Event]: faCalendarDay,
  [SpaceType.Work]: faBriefcase,
  [SpaceType.Provider]: faUser,
};
