import {
  faBriefcase,
  faCalendarDay,
  faHome,
  faUser,
  faUsers,
} from "@fortawesome/pro-light-svg-icons";
import { SpaceAccessEnum, SpaceType } from "@type/graphql";
import {
  faBtHub,
  faBtSpace,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { MeetingAccessLevel, WaitingRoomType } from "@av-meetup-core/enums";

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
export const SPACE_ACCESS: Option[] = [
  {
    id: "Public",
    value: SpaceAccessEnum.Public,
  },
  {
    id: "Private",
    value: SpaceAccessEnum.Private,
  },
  {
    id: "Secret",
    value: SpaceAccessEnum.Secret,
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

export enum MeetupNowInvitesType {
  Everyone = "EVERYONE",
  Users = "USERS",
}

export const MEETUP_NOW_INVITES: Option[] = [
  {
    id: "Everyone",
    value: MeetupNowInvitesType.Everyone,
  },
  {
    id: "Participants",
    value: MeetupNowInvitesType.Users,
  },
];

export const SCHEDULE_MEETING_SETTINGS_WAITING_ROOM_PARTICIPANT: Option[] = [
  {
    id: "All Participants",
    value: WaitingRoomType.AllParticipants,
  },
  {
    id: "Guest",
    value: WaitingRoomType.GuestsOnly,
  },
];
export const SCHEDULE_MEETING_SETTINGS_MEETINGS_ACCESS: Option[] = [
  {
    id: "Open",
    value: MeetingAccessLevel.OPEN,
  },
  {
    id: "Private",
    value: MeetingAccessLevel.Private,
  },
];
