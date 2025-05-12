import { MeetupDataStreamEventsDataChannelPayload } from "@av-meetup-react/types/meetup-data-stream.types";

export enum AudioControlActions {
  Mute = "mute",
  Unmute = "unmute",
}

export interface AudioControlEvent {
  action: AudioControlActions;
}

export interface MeetupDataStreamRoomEvents {
  // Audio Control
  "audio-control": AudioControlEvent;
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
