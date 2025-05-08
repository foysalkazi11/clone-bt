import { useCallback, useEffect } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useMeetupDataChannel } from "./useMeetupDataChannel";
import {
  MeetupDataChannels,
  ParticipantMetadata,
  WhisperAccepted,
  WhisperHanged,
  WhisperInitiated,
  WhisperNotAnswered,
  WhisperRejected,
} from "@av-meetup-core/types/meetup-data-channel";
import { useObservable } from "./useObservable";
import { AVWhisperParticipant } from "@av-meetup-core/objects";

type WhisperEmitEvent =
  | "whisper-offer"
  | "whisper-answer"
  | "whisper-ice"
  | "initiated"
  | "accepted"
  | "rejected"
  | "hanged";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperInitiated) => void;
  onAccepted?: (e: WhisperAccepted) => void;
  onHanged?: (e: WhisperHanged) => void;
  onRejected?: (e: WhisperRejected) => void;
}

export function useWhisperDataChannel(args:WhisperEventHandlers) {
  const { state, actions } = useMeetup();
  const { emit, events } = useMeetupDataChannel<MeetupDataChannels, "whisper">("whisper");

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

      const callerId = state.localParticipant.identity;
      const peer = new RTCPeerConnection();

      peer.onicecandidate = (event) => {
        if (event.candidate) {
          emit("whisper-ice", {
            event: "whisper-ice",
            data: { candidate: event.candidate.toJSON() },
            senderId: callerId,
            receiverId,
          });
        }
      };

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);

      emit("whisper-offer", {
        event: "whisper-offer",
        data: { offer: JSON.stringify(offer) },
        senderId: callerId,
        receiverId,
      });

      // Store peer locally if needed (map[receiverId] = peer)
    },
    [state.localParticipant, emit],
  );

  const accept = useCallback(
    async (callerId: string, offer: string) => {
      if (!state.localParticipant) return;

      const receiverId = state.localParticipant.identity;
      const peer = new RTCPeerConnection();

      peer.onicecandidate = (event) => {
        if (event.candidate) {
          emit("whisper-ice", {
            event: "whisper-ice",
            data: { candidate: event.candidate.toJSON() },
            senderId: receiverId,
            receiverId: callerId,
          });
        }
      };

      await peer.setRemoteDescription(new RTCSessionDescription(JSON.parse(offer)));

      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);

      emit("whisper-answer", {
        event: "whisper-answer",
        data: { answer: JSON.stringify(answer) },
        senderId: receiverId,
        receiverId: callerId,
      });

      handleStartWhisper(callerId);

      // Store peer locally if needed
    },
    [state.localParticipant, emit, handleStartWhisper],
  );

  const reject = useCallback(
    async (callerId: string) => {
      if (!state.localParticipant) return;

      const receiverId = state.localParticipant.identity;
      const message: WhisperRejected = { callerId, receiverId };
      handleStopWhisper(state.localParticipant.identity);
      emit("rejected", message);
    },
    [state.localParticipant, emit],
  );

  const hang = useCallback(
    async (receiverId: string) => {
      if (!state.localParticipant) return;

      const callerId = state.localParticipant.identity;
      const message: WhisperHanged = { callerId, receiverId };
      handleStopWhisper(state.localParticipant.identity);
      emit("hanged", message);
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

  useObservable(events.on("initiated"), (e) => {
    console.log(e);
    if(typeof args.onInitiated === "function") {
      args.onInitiated(e);
    }
  });

  useObservable(events.on("accepted"), (data) => {
    if(typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
    handleStartWhisper(data.receiverId);
    console.log(data);
  });

  useObservable(events.on("rejected"), (e) => {
    console.log(e);
    if(typeof args.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events.on("hanged"), (e) => {
    console.log(e);
    if(typeof args.onHanged === "function") {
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
