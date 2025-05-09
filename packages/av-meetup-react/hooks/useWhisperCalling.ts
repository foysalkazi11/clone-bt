import { useCallback } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useMeetupDataChannel } from "./useMeetupDataChannel";
import { useObservable } from "./useObservable";
import {
  ParticipantMetadata,
  WhisperAcceptedEvent,
  WhisperHangedEvent,
  WhisperInitiatedEvent,
  WhisperRejectedEvent,
} from "@av-meetup-react/types";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperInitiatedEvent) => void;
  onAccepted?: (e: WhisperAcceptedEvent) => void;
  onHanged?: (e: WhisperHangedEvent) => void;
  onRejected?: (e: WhisperRejectedEvent) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state, actions } = useMeetup();
  const { emit, events } = useMeetupDataChannel("whisper");

  const handleStartWhisper = useCallback(
    (participantId: string) => {
      const participants = state?.remoteParticipant || [];
      console.log("🔹 Initiating Whisper for:", participants);
      if (!actions.startWhisper) {
        console.error("🚨 startWhisper function not available in context!");
        return;
      }
      actions.startWhisper(participantId);
    },
    [actions, state?.remoteParticipant],
  );

  const handleStopWhisper = (participantId: string) => {
    console.log("🛑 Stopping Whisper for:", participantId);
    if (!actions.stopWhisper) {
      console.error("🚨 stopWhisper function not available in context!");
      return;
    }
    actions.stopWhisper(participantId);
  };

  const initiate = useCallback(
    async (receiverId: string) => {
      if (!state.localParticipant) return;

      console.log("📤 Initiating whisper event");

      const callerId = state.localParticipant.identity;
      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(state.localParticipant.metadata || '{}') as ParticipantMetadata;
      } catch (e) {
        console.warn("⚠️ Failed to parse participant metadata:", e);
      }

      const message: WhisperInitiatedEvent = { callerId, receiverId, metadata };

      try {
        emit("whisper-initiated", message);
        console.log("✅ Whisper initiated:", message);
      } catch (error) {
        console.error("❌ Error emitting whisper:", error);
      }
    },
    [state.localParticipant, emit],
  );


  const accept = useCallback(
    async (callerId: string) => {
      if (!state.localParticipant) return;

      const receiverId = state.localParticipant.identity;
      const message: WhisperAcceptedEvent = { callerId, receiverId };

      emit("whisper-accepted", message);
      handleStartWhisper(callerId);
    },
    [state.localParticipant, emit, handleStartWhisper],
  );


  const reject = useCallback(
    async (callerId: string) => {
      if (!state.localParticipant) return;

      const receiverId = state.localParticipant.identity;
      const message: WhisperRejectedEvent = { callerId, receiverId };
      handleStopWhisper(state.localParticipant.identity);
      emit("whisper-rejected", message);
    },
    [state.localParticipant, emit],
  );

  const hang = useCallback(
    async (receiverId: string) => {
      if (!state.localParticipant) return;

      const callerId = state.localParticipant.identity;
      const message: WhisperHangedEvent = { callerId, receiverId };
      handleStopWhisper(state.localParticipant.identity);
      emit("whisper-hanged", message);
    },
    [state.localParticipant, emit],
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

  useObservable(events.on("whisper-initiated"), (e) => {
    console.log(e);
    if (typeof args.onInitiated === "function") {
      args.onInitiated(e);
    }
  });

  useObservable(events.on("whisper-accepted"), (data) => {
    if (typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
    handleStartWhisper(data.receiverId);
    console.log(data);
  });

  useObservable(events.on("whisper-rejected"), (e) => {
    console.log(e);
    if (typeof args.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events.on("whisper-hanged"), (e) => {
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
