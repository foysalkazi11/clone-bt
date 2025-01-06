import { JoinPeekResponse } from "@av-meetup-core/schemas/mutations/join-peek.graphql";
import { RemoteParticipant, Room } from "livekit-client";
import {
  GuestJoinPeekInput,
  JoinPeekGuestResponse,
} from "@av-meetup-core/schemas";

export interface PeekActions {
  joinPeek: (
    meetupId: string,
  ) => Promise<JoinPeekResponse["joinPeek"] | undefined>;
  joinPeekAsGuest: (
    data: GuestJoinPeekInput,
  ) => Promise<JoinPeekGuestResponse["joinPeekAsGuest"] | undefined>;
  exitPeek(): void;
}

export interface PeekState {
  room: Room | null;
  remoteParticipant: RemoteParticipant[];
}
