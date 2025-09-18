export enum AVMeetupType {
  Webinar = "Webinar",
  Broadcast = "Broadcast",
  Meeting = "Meeting",
  DirectCall = "DirectCall",
  ScheduledMeeting = "ScheduledMeeting",
  ProviderMeet = "ProviderMeet",
  DMMeet = "DMMeet",
  Permalink = "PERMA_LINK",
}

export enum AVMeetupModeStatus {
  Created = "Created",
  Started = "Started",
  Closed = "Closed",
}

export enum AVMeetupEndStatus {
  TenMinutesBefore = "TenMinutesBefore",
  OneMinuteBefore = "OneMinute",
  OnGoing = "OnGoing",
}

export enum AVMeetupIntervalEnum {
  Daily = "daily",
  Weekly = "weekly",
  Monthly = "monthly",
  Yearly = "yearly",
}

export enum MeetupSessionStateEnum {
  Created = "Created",
  Active = "Active",
  Closed = "Closed",
}

export enum AVMeetupDaysEnum {
  Sunday = "sunday",
  Monday = "monday",
  Tuesday = "tuesday",
  Wednesday = "wednesday",
  Thursday = "thursday",
  Friday = "friday",
  Saturday = "saturday",
}

export enum DurationUnit {
  Hours = "Hours",
  Minutes = "Minutes",
}
