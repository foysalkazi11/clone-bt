import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { AVMeetup } from "@av-meetup-core/types";
import {
  faCalendarClock,
  faCameraWeb,
  faCirclePlay,
} from "@fortawesome/pro-light-svg-icons";

export const isMeetupToday = (meetup: AVMeetup): boolean => {
  if (!meetup.startTime) return false;
  const today = new Date().toISOString().split("T")[0];
  const meetupDate = meetup.startTime
    ? new Date(meetup.startTime).toISOString().split("T")[0]
    : "";

  // console.log({ today, meetupDate });

  return meetupDate === today;
};

export const meetsDisplayCriteria = (
  meetup: AVMeetup,
  space: string | string[],
  roomId?: string,
): boolean => {
  if (roomId && meetup.roomId !== roomId) return false;
  return (
    (meetup?.status !== AVMeetupModeStatus.Closed ||
      meetup.type !== AVMeetupType.DMMeet) &&
    meetup.spaceId === space &&
    (meetup.type === AVMeetupType.ScheduledMeeting ||
      meetup.type === AVMeetupType.Meeting ||
      meetup.type === AVMeetupType.Permalink)
  );
};

export const meetIcon = (meetupType: AVMeetupType) => {
  let icon = faCirclePlay;
  switch (meetupType) {
    case AVMeetupType.DMMeet:
      icon = faCameraWeb;
      break;
    case AVMeetupType.ScheduledMeeting:
      icon = faCalendarClock;
      break;

    default:
      break;
  }
  return icon;
};
