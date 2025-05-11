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
import { useMeetupTextStream } from "@av-meetup-react/hooks/useMeetupTextStream";
import {
  MeetupTextStreamTopics,
  TextStreamPayload,
} from "@av-meetup-react/types/meetup-text-stream.types";

interface WhisperEventHandlers {
  onInitiated?: (e: TextStreamPayload<WhisperInitiatedEvent>) => void;
  onAccepted?: (e: TextStreamPayload<WhisperAcceptedEvent>) => void;
  onHanged?: (e: TextStreamPayload<WhisperHangedEvent>) => void;
  onRejected?: (e: TextStreamPayload<WhisperRejectedEvent>) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state, actions } = useMeetup();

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
        state.whisperRoom?.emitData("initiated", message, {
          destinationIdentities: [identity],
        });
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

      state.whisperRoom?.emitData("accepted", message, {
        destinationIdentities: [identity],
      });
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
      state.whisperRoom?.emitData("rejected", message);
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
      state.whisperRoom?.emitData("hanged", message);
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
