import { RemoteParticipant } from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";

export enum AvRoomDataChannelTopics {
    RoomEvents="room-events",
    WhisperEvents="whisper-events"
}


export interface DataChannelMessage<E> {
    payload: E;
    participant?: RemoteParticipant;
    kind?: DataPacket_Kind;
    topic?: string;
    destinationIdentities?: string[];
}