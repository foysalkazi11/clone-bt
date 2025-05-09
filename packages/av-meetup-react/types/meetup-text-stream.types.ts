import { MeetupTextStreamEvents } from "@av-meetup-react/types/meetup-text-streams-whisper";

export enum MeetupTextStreamTopics {
  RoomEvents="room-events",
  WhisperEvents="whisper-events"
}

export interface TextStreamPayload<E> {
  payload: E;
  identity: string
}


export type MeetupEventsOTextStream<
  Events extends MeetupTextStreamEvents,
  Channel extends keyof Events,
> = Events[Channel] extends Record<string, any> ? Events[Channel] : never;

