import { MeetupDataStreamEventsWhisperMessage } from "@av-meetup-react/types/meetup-data-streams-whisper";
import { MeetupDataStreamEventsRoomMessage } from "@av-meetup-react/types/meetup-data-streams-room";
import { DataPacket_Kind, RemoteParticipant } from "livekit-client";

export enum MeetupDataStreamEventsTopics {
  RoomEvents = "room-events",
  WhisperEvents = "whisper-events",
}

export interface MeetupDataStreamEventsPayload<E> {
  payload: E;
  identity: string;
}

export interface MeetupDataStreamEventsDataChannelPayload<E> {
  payload: E;
  participant?: RemoteParticipant;
  kind?: DataPacket_Kind;
  topic?: string;
  destinationIdentities?: string[];
}

export interface MeetupDataStreamEvents {
  [MeetupDataStreamEventsTopics.WhisperEvents]: MeetupDataStreamEventsWhisperMessage;
  [MeetupDataStreamEventsTopics.RoomEvents]: MeetupDataStreamEventsRoomMessage;
}

export type MeetupEventsOfDataStream<
  Events extends MeetupDataStreamEvents,
  Channel extends keyof Events,
> = Events[Channel] extends Record<string, any> ? Events[Channel] : never;
