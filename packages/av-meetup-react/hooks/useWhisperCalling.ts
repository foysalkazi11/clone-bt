import { useCallback, useMemo } from "react";
import { useMeetup } from "@av-meetup-react/contexts";
import { useObservable } from "./useObservable";

import {
  ParticipantMetadata,
  MeetupWhisperPusherEvents,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherHangedEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherRejectedEvent,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";

interface WhisperEventHandlers {
  onInitiated?: (e: WhisperPusherInitiatedEvent) => void;
  onAccepted?: (e: WhisperPusherAcceptedEvent) => void;
  onHanged?: (e: WhisperPusherHangedEvent) => void;
  onRejected?: (e: WhisperPusherRejectedEvent) => void;
}

export function useWhisperDataChannel(args: WhisperEventHandlers) {
  const { state } = useMeetup();

  const events = useMemo(() => {
    return state.whisperRoom?.events;
  }, [state.whisperRoom]);

  const initiate = useCallback(
    async (identity: string) => {
      console.log("🔄 initiate called with identity:", identity);

      if (!state.localParticipant) {
        console.warn("⚠️ localParticipant not available");
        return;
      }

      let metadata: ParticipantMetadata | undefined;

      try {
        metadata = JSON.parse(
          state.localParticipant.metadata || "{}",
        ) as ParticipantMetadata;
        console.log("✅ Parsed participant metadata:", metadata);
      } catch (e) {
        console.warn("⚠️ Failed to parse participant metadata:", e);
      }

      const callerIdentity = state.localParticipant.identity;
      console.log("📞 Caller identity:", callerIdentity);

      const sid = await state.room?.getSid();
      console.log("📡 Room SID:", sid);

      if (!sid) {
        console.error("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const meetupId = sid;
      if (!metadata) {
        console.warn("⚠️ Metadata is undefined, aborting initiate");
        return;
      }

      const message: MeetupWhisperPusherEvents[MeetupWhisperPusherEventsEnum.INITIATED] =
        {
          metadata: {
            displayName: metadata.displayName,
            email: metadata.email,
            firstName: metadata.firstName,
            lastName: metadata.lastName,
            id: metadata.id,
            image: metadata.image,
            title: metadata.title,
            uid: metadata.uid,
            userId: metadata.userId,
          },
          meetup: meetupId,
          from: callerIdentity,
          to: identity,
        };

      console.log("📤 Emitting INITIATED message:", message);

      try {
        state.whisperRoom?.emitPusherEvent(
          MeetupWhisperPusherEventsEnum.INITIATED,
          message,
        );
      } catch (error) {
        console.error("❌ Error emitting INITIATED whisper:", error);
      }
    },
    [state.localParticipant, state.room, state.whisperRoom],
  );

  const accept = useCallback(
    async (identity: string) => {
      console.log("🔄 accept called with identity:", identity);

      if (!state.localParticipant) {
        console.warn("⚠️ localParticipant not available");
        return;
      }

      const sid = await state.room?.getSid();
      console.log("📡 Room SID:", sid);

      if (!sid) {
        console.error("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const meetupId = sid;
      const participant = state.whisperRoom?.participants.get(identity);
      console.log("👥 Target participant:", participant);

      if (!participant) {
        console.warn("⚠️ Target participant not found in whisperRoom");
        return;
      }

      state.whisperRoom?.startWhisper(identity);
      console.log(`🎤 Started whisper with ${identity}`);

      if (!state.room?.localParticipant) {
        console.warn("⚠️ Local participant not found in room");
        return;
      }

      const message: WhisperPusherAcceptedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting ACCEPTED message:", message);

      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.ACCEPTED,
        message,
      );
    },
    [state],
  );

  const reject = useCallback(
    async (identity: string) => {
      console.log("🔄 reject called with identity:", identity);

      if (!state.localParticipant) {
        console.warn("⚠️ localParticipant not available");
        return;
      }

      const sid = await state.room?.getSid();
      console.log("📡 Room SID:", sid);

      if (!sid) {
        console.error("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const meetupId = sid;
      const message: WhisperPusherRejectedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting REJECTED message:", message);

      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.REJECTED,
        message,
      );
    },
    [state.localParticipant, state.room, state.whisperRoom],
  );

  const hang = useCallback(
    async (identity: string) => {
      console.log("🔄 hang called with identity:", identity);

      if (!state.localParticipant) {
        console.warn("⚠️ localParticipant not available");
        return;
      }

      await state.whisperRoom?.stopWhisper(identity);
      console.log(
        `🛑 Stopped whisper for self: ${state.localParticipant.identity}`,
      );

      const sid = await state.room?.getSid();
      console.log("📡 Room SID:", sid);

      if (!sid) {
        console.error("❌ Room SID is undefined");
        throw new Error("Room SID is undefined");
      }

      const meetupId = sid;
      state.whisperRoom?.stopWhisper(identity);
      console.log(`🛑 Stopped whisper with target: ${identity}`);

      const message: WhisperPusherHangedEvent = {
        meetup: meetupId,
        from: state.localParticipant.identity,
        to: identity,
      };

      console.log("📤 Emitting HANGUP message:", message);

      state.whisperRoom?.emitPusherEvent(
        MeetupWhisperPusherEventsEnum.HANGUP,
        message,
      );
    },
    [state.localParticipant, state.room, state.whisperRoom],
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
    if (typeof args.onInitiated === "function") {
      args.onInitiated(e);
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.ACCEPTED), (data) => {
    if (typeof args.onAccepted === "function") {
      args.onAccepted(data);
    }
    console.log(data);
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.REJECTED), (e) => {
    console.log(e);
    if (typeof args.onRejected === "function") {
      args.onRejected(e);
    }
  });

  useObservable(events?.on(MeetupWhisperPusherEventsEnum.HANGUP), (e) => {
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
