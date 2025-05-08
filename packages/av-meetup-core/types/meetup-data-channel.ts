import { MeetupDataChannelWhisperEvents } from "@av-meetup-react/types";

export interface MeetupDataChannels {
  whisper: MeetupDataChannelWhisperEvents;
}

export type MeetupEventsOfDataChannel<
  Events extends MeetupDataChannels,
  Channel extends keyof Events,
> = Events[Channel] extends Record<string, any> ? Events[Channel] : never;
