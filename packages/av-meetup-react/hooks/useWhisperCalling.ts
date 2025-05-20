import { useCallback, useMemo, useRef } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "./useObservable";
import { v4 as uuidV4 } from "uuid";
import {
  ParticipantMetadata,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherHangedEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherRejectedEvent,
  MeetupWhisperPusherEventsEmitter,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperPusherInitiatedEvent) => void;
  onAccepted?: (e: WhisperPusherAcceptedEvent) => void;
  onHanged?: (e: WhisperPusherHangedEvent) => void;
  onRejected?: (e: WhisperPusherRejectedEvent) => void;
}

export function useWhisperDataChannel(args?: WhisperEventHandlers) {
  const { state } = useMeetup();
  const callerDataRef = useRef<{
    room: string;
  } | null>(null);

  const events = useMemo(() => {
    return state.whisperRoom?.events;
  }, [state.whisperRoom]);

  const initiate = useCallback(
    async (identity: string) => {
      const room = uuidV4();
      if (!state.localParticipant) return;
      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(
          state.localParticipant.metadata || "{}",
        ) as ParticipantMetadata;
      } catch (e) {
        console.warn("⚠️ Failed to parse participant metadata:", e);
      }

      const callerIdentity = state.localParticipant.identity;

      if (!metadata) {
        return;
      }

      const message: MeetupWhisperPusherEventsEmitter[MeetupWhisperPusherEventsEnum.INITIATED] =
        {
          metadata: {
            displayName: metadata?.displayName,
            email: metadata?.email,
            firstName: metadata?.firstName,
            lastName: metadata?.lastName,
            id: metadata?.id,
            image: metadata?.image,
            title: metadata?.title,
            uid: metadata?.uid,
            userId: metadata?.userId,
          },
          room: room,
          from: callerIdentity,
          to: identity,
        };

      try {
        state.whisperRoom?.emitPusherEvent(
          MeetupWhisperPusherEventsEnum.INITIATED,
          message,
        );

        return message;
      } catch (error) {
        console.error("❌ Error emitting whisper:", error);
      }
    },
    [state.localParticipant, state.whisperRoom],
  );

  const accept = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;

      const roomInfo = state.whisperRoom?.info.find(identity);
      if (!roomInfo) return;

      state.whisperRoom?.startWhisper(roomInfo.room);
      if (!state.room?.localParticipant) {
        return;
      }

      const message: Omit<WhisperPusherAcceptedEvent, "serverUri" | "token"> = {
        room: roomInfo.room,
        from: state.localParticipant.identity,
        to: identity,
      };

      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.ACCEPTED,
        message,
      );
    },
    [state],
  );

  const reject = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;
      const roomInfo = state.whisperRoom?.info.find(identity);
      if (!roomInfo) return;

      const message: WhisperPusherRejectedEvent = {
        room: roomInfo.room,
        from: state.localParticipant.identity,
        to: identity,
      };
      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.REJECTED,
        message,
      );
    },
    [state.localParticipant, state.whisperRoom],
  );

  const mute = () => {
    state.whisperRoom?.disableMicrophone();
  };

  const unmute = () => {
    state.whisperRoom?.enableMicrophone();
  };

  const hang = useCallback(
    async (identity: string) => {
      if (!state.localParticipant) return;
      const roomInfo = state.whisperRoom?.info.find(identity);
      if (!roomInfo) return;

      await state.whisperRoom?.stopWhisper(roomInfo.room);
      const message: WhisperPusherHangedEvent = {
        room: roomInfo.room,
        from: state.localParticipant.identity,
        to: identity,
      };
      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.HANGUP,
        message,
      );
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

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.INITIATED), (e) => {
    console.log(e);
    if (typeof args?.onInitiated === "function") {
      args.onInitiated(e);
    }
    callerDataRef.current = {
      room: e.room,
    };
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.ACCEPTED), (data) => {
    if (typeof args?.onAccepted === "function") {
      args.onAccepted(data);
    }
    console.log(data);
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.REJECTED), (e) => {
    console.log(e);
    if (typeof args?.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.HANGUP), (e) => {
    console.log(e);
    if (typeof args?.onHanged === "function") {
      args.onHanged(e);
    }
  });

  return {
    callerDataRef,
    initiate,
    accept,
    reject,
    hang,
    mute,
    unmute,
  };
}
