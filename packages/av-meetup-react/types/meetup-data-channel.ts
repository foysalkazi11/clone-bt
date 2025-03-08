import { DataChannelMessage } from "./meetup-data-channel-types";

/**
 * 🔹 Audio Control Actions Enum
 */
export enum AudioControlActions {
  Mute = "mute",
  Unmute = "unmute",
}

export interface AudioControlEvent {
  action: AudioControlActions;
}


/**
 * 🔹 Main Data Channel Events Interface (Merged)
 */
export interface MeetupDataChannelEvents {
  // Audio Control
  "audio-control": AudioControlEvent;
}


export type MeetupDataChannelEventsMessage = {
  [K in keyof MeetupDataChannelEvents]: DataChannelMessage<MeetupDataChannelEvents[K]>;
};

/**
 * 🔹 Generic Data Message Interface for DataChannel Communication
 */
export interface DataMessageInterface<
  EventType extends keyof MeetupDataChannelEvents = keyof MeetupDataChannelEvents,
> {
  event: EventType;
  data: MeetupDataChannelEvents[EventType];
}
