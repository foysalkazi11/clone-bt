import { JoinPeekResponse } from "@av-meetup-core/schemas/mutations/join-peek.graphql";
import { RemoteParticipant, Room } from "livekit-client";

export interface PeekActions {
  joinPeek: (
    meetupId: string,
  ) => Promise<JoinPeekResponse["joinPeek"] | undefined>;
  exitPeek(): void;
}

export interface PeekState {
  room: Room | null;
  remoteParticipant: RemoteParticipant[];
}
