import { useCallback, useMemo } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "./useObservable";
import {
  ParticipantMetadata,
  WhisperAcceptedEvent,
  WhisperHangedEvent,
  WhisperInitiatedEvent,
  WhisperRejectedEvent,
} from "@av-meetup-react/types";
import { MeetupDataStreamEventsPayload } from "@av-meetup-react/types/meetup-data-stream.types";

interface WhisperEventHandlers {
  onInitiated?: (
    e: MeetupDataStreamEventsPayload<WhisperInitiatedEvent>,
  ) => void;
  onAccepted?: (e: MeetupDataStreamEventsPayload<WhisperAcceptedEvent>) => void;
  onHanged?: (e: MeetupDataStreamEventsPayload<WhisperHangedEvent>) => void;
  onRejected?: (e: MeetupDataStreamEventsPayload<WhisperRejectedEvent>) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state } = useMeetup();

  const events = useMemo(() => {
    return state.whisperRoom?.emitter;
  }, [state.whisperRoom]);

  const initiate = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;
      console.log("🤝 Initiating whisper call with:", identity);
      console.log("📤 Initiating whisper event");

      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(
          state.localParticipant.metadata || "{}",
        ) as ParticipantMetadata;
      } catch (e) {
        console.warn("⚠️ Failed to parse participant metadata:", e);
      }

      const callerIdentity = state.localParticipant.identity;
      const message: WhisperInitiatedEvent = {
        metadata,
        callerIdentity: callerIdentity,
        receiverIdentity: identity,
      };

      try {
        state.whisperRoom?.emitDataMessage("initiated", message, identity);
        console.log("destinationIdentities: ", identity);

        console.log("✅ Whisper initiated:", message);
      } catch (error) {
        console.error("❌ Error emitting whisper:", error);
      }
    },
    [state.localParticipant, state.whisperRoom],
  );

  const accept = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const message: WhisperAcceptedEvent = { participantId: identity };

      state.whisperRoom?.emitDataMessage("accepted", message, identity);
      state.whisperRoom?.startWhisper(identity);
    },
    [state.localParticipant, state.whisperRoom],
  );

  const reject = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const message: WhisperRejectedEvent = {
        participantId: identity,
      };
      state.whisperRoom?.stopWhisper(state.localParticipant.identity);
      state.whisperRoom?.emitDataMessage("rejected", message, identity);
    },
    [state.localParticipant, state.whisperRoom],
  );

  const hang = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const message: WhisperHangedEvent = {
        participantId: identity,
      };
      state.whisperRoom?.stopWhisper(state.localParticipant.identity);
      state.whisperRoom?.emitDataMessage("hanged", message, identity);
    },
    [state.localParticipant, state.whisperRoom],
  );

  // const notAnswer = useCallback(
  //   async (callerId: string) => {
  //     if (!state.localParticipant) return;
  //
  //     const receiverId = state.localParticipant.identity;
  //     const message: WhisperNotAnswered = { callerId, receiverId };
  //
  //     await emit("not-answered", message);
  //   },
  //   [state.localParticipant, emit],
  // );

  useObservable(events?.on("initiated"), (e) => {
    console.log(e);
    if (typeof args.onInitiated === "function") {
      args.onInitiated(e);
    }
  });

  useObservable(events?.on("accepted"), (data) => {
    if (typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
    state.whisperRoom?.startWhisper(data.identity);
    console.log(data);
  });

  useObservable(events?.on("rejected"), (e) => {
    console.log(e);
    if (typeof args.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events?.on("hanged"), (e) => {
    console.log(e);
    if (typeof args.onHanged === "function") {
      args.onHanged(e);
    }
  });

  return {
    initiate,
    accept,
    reject,
    hang,
  };
}
