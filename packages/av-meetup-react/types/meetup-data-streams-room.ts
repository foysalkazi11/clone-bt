import { MeetupDataStreamEventsDataChannelPayload } from "@av-meetup-react/types/meetup-data-stream.types";

export enum AudioControlActions {
  Mute = "mute",
  Unmute = "unmute",
}

export enum MeetupActionsEnum {
  RedirectToMeetupView = "redirect-to-meetup-view",
}

export interface AudioControlEvent {
  action: AudioControlActions;
}

export interface MeetupActionEvent {
  action: MeetupActionsEnum;
}

export interface MeetupDataStreamRoomEvents {
  // Audio Control
  "audio-control": AudioControlEvent;
  "meetup-actions": MeetupActionEvent;
}

export type MeetupDataStreamEventsRoomMessage = {
  [K in keyof MeetupDataStreamRoomEvents]: MeetupDataStreamEventsDataChannelPayload<
    MeetupDataStreamRoomEvents[K]
  >;
};

export type DataStreamRoomInterface = {
  [K in keyof MeetupDataStreamRoomEvents]: {
    event: K;
    data: MeetupDataStreamRoomEvents[K];
  };
}[keyof MeetupDataStreamRoomEvents];
